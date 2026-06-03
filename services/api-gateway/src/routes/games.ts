import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { db } from '../db/postgres.js';
import { gameResults } from '../db/schema.js';
import { eq, and, gte, desc } from 'drizzle-orm';

const submitResultSchema = z.object({
  gameId: z.string().min(1),
  sessionId: z.string().min(1),
  score: z.number().int().min(0),
  accuracy: z.number().min(0).max(1),
  reactionTimeMs: z.number().min(0),
  difficultyLevel: z.number().int().min(1),
  durationSeconds: z.number().min(0),
  cognitiveDomains: z.array(z.string()),
  rawData: z.record(z.unknown()).optional(),
});

export async function registerGameRoutes(app: FastifyInstance) {
  app.post('/games/results', { preHandler: [app.authenticate] }, async (request, reply) => {
    const userId = (request.user as { userId: string }).userId;
    const result = submitResultSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input', details: result.error.flatten() },
      });
    }

    const data = result.data;
    const [record] = await db
      .insert(gameResults)
      .values({
        userId,
        ...data,
      })
      .returning();

    reply.status(201).send({ success: true, data: record });
  });

  app.get('/games/results', { preHandler: [app.authenticate] }, async (request, reply) => {
    const userId = (request.user as { userId: string }).userId;
    const query = request.query as { gameId?: string; days?: string };
    const days = query.days ? parseInt(query.days, 10) : 30;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    let conditions = [eq(gameResults.userId, userId), gte(gameResults.timestamp, cutoff)];
    if (query.gameId) {
      conditions.push(eq(gameResults.gameId, query.gameId));
    }

    const results = await db
      .select()
      .from(gameResults)
      .where(and(...conditions))
      .orderBy(desc(gameResults.timestamp))
      .limit(100);

    reply.send({ success: true, data: results });
  });
}
