import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { z } from 'zod';
import { db } from '../db/postgres.js';
import { users, refreshTokens } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { env } from '../config/env.js';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
  displayName: z.string().min(2).max(100),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function registerAuthRoutes(app: FastifyInstance) {
  app.post('/auth/register', async (request, reply) => {
    const result = registerSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: result.error.flatten() },
      });
    }

    const { email, password, displayName } = result.data;

    const existing = await db.select().from(users).where(eq(users.email, email)).limit(1);
    if (existing.length > 0) {
      return reply.status(409).send({
        success: false,
        error: { code: 'EMAIL_EXISTS', message: 'Email already registered' },
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const [user] = await db
      .insert(users)
      .values({ email, passwordHash, displayName })
      .returning();

    const accessToken = app.jwt.sign({ userId: user.id, email: user.email, tier: user.subscriptionTier });
    const refreshToken = await generateRefreshToken(user.id);

    reply.status(201).send({
      success: true,
      data: {
        user: { id: user.id, email: user.email, displayName: user.displayName },
        accessToken,
        refreshToken,
      },
    });
  });

  app.post('/auth/login', async (request, reply) => {
    const result = loginSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input' },
      });
    }

    const { email, password } = result.data;
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (!user) {
      return reply.status(401).send({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
      });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.status(401).send({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' },
      });
    }

    const accessToken = app.jwt.sign({ userId: user.id, email: user.email, tier: user.subscriptionTier });
    const refreshToken = await generateRefreshToken(user.id);

    reply.send({
      success: true,
      data: {
        user: { id: user.id, email: user.email, displayName: user.displayName, tier: user.subscriptionTier },
        accessToken,
        refreshToken,
      },
    });
  });

  app.post('/auth/refresh', async (request, reply) => {
    const body = request.body as { refreshToken?: string };
    if (!body.refreshToken) {
      return reply.status(400).send({
        success: false,
        error: { code: 'MISSING_TOKEN', message: 'Refresh token required' },
      });
    }

    const tokenHash = await bcrypt.hash(body.refreshToken, 10);
    const [tokenRecord] = await db
      .select()
      .from(refreshTokens)
      .where(eq(refreshTokens.tokenHash, tokenHash))
      .limit(1);

    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
      return reply.status(401).send({
        success: false,
        error: { code: 'INVALID_TOKEN', message: 'Invalid or expired refresh token' },
      });
    }

    const [user] = await db.select().from(users).where(eq(users.id, tokenRecord.userId)).limit(1);
    if (!user) {
      return reply.status(401).send({
        success: false,
        error: { code: 'USER_NOT_FOUND', message: 'User not found' },
      });
    }

    const accessToken = app.jwt.sign({ userId: user.id, email: user.email, tier: user.subscriptionTier });
    reply.send({ success: true, data: { accessToken } });
  });

  app.post('/auth/logout', async (request, reply) => {
    const body = request.body as { refreshToken?: string };
    if (body.refreshToken) {
      const tokenHash = await bcrypt.hash(body.refreshToken, 10);
      await db.delete(refreshTokens).where(eq(refreshTokens.tokenHash, tokenHash));
    }
    reply.send({ success: true });
  });
}

async function generateRefreshToken(userId: string): Promise<string> {
  const token = crypto.randomUUID();
  const tokenHash = await bcrypt.hash(token, 10);
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  await db.insert(refreshTokens).values({
    userId,
    tokenHash,
    expiresAt,
  });

  return token;
}
