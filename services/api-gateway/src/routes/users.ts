import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { db } from '../db/postgres.js';
import { users, profiles } from '../db/schema.js';
import { eq } from 'drizzle-orm';

const updateProfileSchema = z.object({
  displayName: z.string().min(2).max(100).optional(),
  age: z.number().int().min(5).max(120).optional(),
  avatarUrl: z.string().url().optional().nullable(),
});

export async function registerUserRoutes(app: FastifyInstance) {
  app.get('/users/me', { preHandler: [app.authenticate] }, async (request, reply) => {
    const userId = (request.user as { userId: string }).userId;
    const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    if (!user) {
      return reply.status(404).send({ success: false, error: { code: 'NOT_FOUND', message: 'User not found' } });
    }

    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);

    reply.send({
      success: true,
      data: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
        age: user.age,
        subscriptionTier: user.subscriptionTier,
        lpi: profile
          ? {
              memory: Number(profile.lpiMemory),
              attention: Number(profile.lpiAttention),
              speed: Number(profile.lpiSpeed),
              flexibility: Number(profile.lpiFlexibility),
              problemSolving: Number(profile.lpiProblemSolving),
              language: Number(profile.lpiLanguage),
              overall: Number(profile.lpiOverall),
            }
          : null,
        baselineCompleted: profile?.baselineCompleted ?? false,
        lastActiveAt: profile?.lastActiveAt,
        createdAt: user.createdAt,
      },
    });
  });

  app.patch('/users/me', { preHandler: [app.authenticate] }, async (request, reply) => {
    const userId = (request.user as { userId: string }).userId;
    const result = updateProfileSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: result.error.flatten() },
      });
    }

    const updateData = result.data;
    await db.update(users).set({ ...updateData, updatedAt: new Date() }).where(eq(users.id, userId));

    reply.send({ success: true });
  });
}
