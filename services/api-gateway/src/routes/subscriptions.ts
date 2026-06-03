import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import Stripe from 'stripe';
import { env } from '../config/env.js';
import { db } from '../db/postgres.js';
import { subscriptions, users } from '../db/schema.js';
import { eq } from 'drizzle-orm';

const stripe = env.STRIPE_SECRET_KEY ? new Stripe(env.STRIPE_SECRET_KEY, { apiVersion: '2024-04-10' }) : null;

const checkoutSchema = z.object({
  tier: z.enum(['premium', 'pro']),
  period: z.enum(['monthly', 'annual']).default('monthly'),
});

export async function registerSubscriptionRoutes(app: FastifyInstance) {
  app.get('/subscriptions/plans', async (_request, reply) => {
    reply.send({
      success: true,
      data: [
        {
          id: 'free',
          name: 'Free',
          price: 0,
          period: 'month',
          features: ['3 games per day', 'Basic analytics', 'Limited AI coach'],
        },
        {
          id: 'premium',
          name: 'Premium',
          price: 7.99,
          period: 'month',
          features: ['Unlimited games', 'Full AI coach', 'Detailed analytics', 'Training plans'],
        },
        {
          id: 'pro',
          name: 'Pro',
          price: 14.99,
          period: 'month',
          features: ['Everything in Premium', '5 family profiles', 'API access', 'Data export'],
        },
      ],
    });
  });

  app.post('/subscriptions/checkout', { preHandler: [app.authenticate] }, async (request, reply) => {
    if (!stripe) {
      return reply.status(503).send({
        success: false,
        error: { code: 'STRIPE_NOT_CONFIGURED', message: 'Payment provider not configured' },
      });
    }

    const userId = (request.user as { userId: string }).userId;
    const result = checkoutSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input' },
      });
    }

    const { tier, period } = result.data;
    const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (!user) {
      return reply.status(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } });
    }

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.displayName,
      });
      customerId = customer.id;
      await db.update(users).set({ stripeCustomerId: customerId }).where(eq(users.id, userId));
    }

    const priceMap: Record<string, Record<string, string>> = {
      premium: { monthly: 'price_premium_monthly', annual: 'price_premium_annual' },
      pro: { monthly: 'price_pro_monthly', annual: 'price_pro_annual' },
    };

    const priceId = priceMap[tier]?.[period];
    if (!priceId) {
      return reply.status(400).send({
        success: false,
        error: { code: 'INVALID_PLAN', message: 'Invalid subscription plan' },
      });
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      success_url: `${request.headers.origin}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.origin}/subscription/cancel`,
    });

    reply.send({ success: true, data: { sessionUrl: session.url } });
  });

  app.post('/subscriptions/webhook', async (request, reply) => {
    if (!stripe || !env.STRIPE_WEBHOOK_SECRET) {
      return reply.status(503).send({ success: false, error: { code: 'NOT_CONFIGURED', message: 'Stripe not configured' } });
    }

    const sig = request.headers['stripe-signature'] as string;
    const payload = request.body as string | Buffer;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(payload, sig, env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      return reply.status(400).send({ success: false, error: { code: 'INVALID_SIGNATURE', message: 'Invalid webhook signature' } });
    }

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerId = session.customer as string;
      const subscriptionId = session.subscription as string;

      const [user] = await db.select().from(users).where(eq(users.stripeCustomerId, customerId)).limit(1);
      if (user) {
        await db.insert(subscriptions).values({
          userId: user.id,
          tier: 'premium',
          status: 'active',
          stripeSubscriptionId: subscriptionId,
          stripeCustomerId: customerId,
        });
        await db.update(users).set({ subscriptionTier: 'premium' }).where(eq(users.id, user.id));
      }
    }

    reply.send({ received: true });
  });
}
