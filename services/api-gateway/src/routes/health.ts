import type { FastifyInstance } from 'fastify';
import { pool } from '../db/postgres.js';
import { redis } from '../db/redis.js';

export async function registerHealthRoutes(app: FastifyInstance) {
  app.get('/health', async (_request, reply) => {
    reply.send({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/ready', async (_request, reply) => {
    try {
      await pool.query('SELECT 1');
      await redis.ping();
      reply.send({ status: 'ready', services: { postgres: 'ok', redis: 'ok' } });
    } catch (err) {
      reply.status(503).send({
        status: 'not_ready',
        services: { postgres: err instanceof Error ? err.message : 'error' },
      });
    }
  });
}
