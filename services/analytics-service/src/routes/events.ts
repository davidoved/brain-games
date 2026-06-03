import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { clickhouse } from '../db/clickhouse.js';
import { randomUUID } from 'crypto';

const eventSchema = z.object({
  user_id: z.string().uuid(),
  event_type: z.string().min(1),
  session_id: z.string().optional(),
  properties: z.record(z.unknown()).optional(),
  device_type: z.string().optional(),
  os: z.string().optional(),
  app_version: z.string().optional(),
});

export async function registerEventRoutes(app: FastifyInstance) {
  app.post('/events', async (request, reply) => {
    const result = eventSchema.safeParse(request.body);
    if (!result.success) {
      return reply.status(400).send({
        success: false,
        error: { code: 'VALIDATION_ERROR', message: 'Invalid input' },
      });
    }

    const data = result.data;
    const eventId = randomUUID();
    const timestamp = new Date();

    try {
      await clickhouse.query(`
        INSERT INTO events (event_id, user_id, event_type, session_id, properties, timestamp, device_type, os, app_version)
        VALUES ('${eventId}', '${data.user_id}', '${data.event_type}', '${data.session_id || ''}', '${JSON.stringify(data.properties || {})}', '${timestamp.toISOString()}', '${data.device_type || 'web'}', '${data.os || 'unknown'}', '${data.app_version || '1.0.0'}')
      `).toPromise();

      reply.status(201).send({ success: true, data: { eventId } });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Failed to store event' },
      });
    }
  });

  app.post('/events/batch', async (request, reply) => {
    const events = request.body as any[];
    if (!Array.isArray(events) || events.length === 0) {
      return reply.status(400).send({
        success: false,
        error: { code: 'INVALID_BATCH', message: 'Expected non-empty array' },
      });
    }

    try {
      const values = events
        .map(
          (e) =>
            `('${randomUUID()}', '${e.user_id}', '${e.event_type}', '${e.session_id || ''}', '${JSON.stringify(e.properties || {})}', '${new Date().toISOString()}', '${e.device_type || 'web'}', '${e.os || 'unknown'}', '${e.app_version || '1.0.0'}')`
        )
        .join(', ');

      await clickhouse.query(`
        INSERT INTO events (event_id, user_id, event_type, session_id, properties, timestamp, device_type, os, app_version)
        VALUES ${values}
      `).toPromise();

      reply.status(201).send({ success: true, data: { count: events.length } });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Failed to store batch' },
      });
    }
  });

  app.get('/events/metrics', async (request, reply) => {
    const query = request.query as { days?: string; event_type?: string };
    const days = parseInt(query.days || '7', 10);
    const eventType = query.event_type;

    try {
      let sql = `
        SELECT
          toDate(timestamp) as date,
          count() as count,
          uniqExact(user_id) as unique_users
        FROM events
        WHERE timestamp >= now() - INTERVAL ${days} DAY
      `;
      if (eventType) {
        sql += ` AND event_type = '${eventType}'`;
      }
      sql += ` GROUP BY date ORDER BY date`;

      const result = await clickhouse.query(sql).toPromise();
      reply.send({ success: true, data: result });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Query failed' },
      });
    }
  });
}
