import type { FastifyInstance } from 'fastify';
import { redis } from '../db/redis.js';
import type { LeaderboardEntry } from '@da-brain/shared-types';

interface LeaderboardQuery {
  type?: 'global' | 'weekly' | 'monthly';
  domain?: string;
  limit?: string;
}

export async function registerLeaderboardRoutes(app: FastifyInstance) {
  app.get('/leaderboard', async (request, reply) => {
    const query = request.query as LeaderboardQuery;
    const type = query.type || 'global';
    const limit = Math.min(parseInt(query.limit || '50', 10), 100);
    const cacheKey = `leaderboard:${type}:${query.domain || 'overall'}`;

    const cached = await redis.get(cacheKey);
    if (cached) {
      return reply.send({ success: true, data: JSON.parse(cached) });
    }

    // In production, query from PostgreSQL with proper ranking
    // For dev/demo, return mock data
    const entries: LeaderboardEntry[] = Array.from({ length: limit }, (_, i) => ({
      userId: `user_${i}`,
      displayName: `Player ${i + 1}`,
      avatarUrl: undefined,
      score: 10000 - i * 150,
      rank: i + 1,
      isCurrentUser: false,
    }));

    await redis.setex(cacheKey, 300, JSON.stringify(entries));
    reply.send({ success: true, data: entries });
  });
}
