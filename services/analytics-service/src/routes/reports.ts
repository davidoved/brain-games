import type { FastifyInstance } from 'fastify';
import { clickhouse } from '../db/clickhouse.js';

export async function registerReportRoutes(app: FastifyInstance) {
  // Weekly report for a user
  app.get('/reports/weekly/:userId', async (request, reply) => {
    const { userId } = request.params as { userId: string };

    try {
      // Games played this week
      const gamesResult = await clickhouse.query(`
        SELECT
          game_id,
          count() as sessions,
          avg(score) as avg_score,
          max(score) as best_score,
          avg(accuracy) as avg_accuracy
        FROM game_results
        WHERE user_id = '${userId}' AND timestamp >= now() - INTERVAL 7 DAY
        GROUP BY game_id
      `).toPromise();

      // Daily activity
      const activityResult = await clickhouse.query(`
        SELECT
          toDate(timestamp) as date,
          count() as sessions,
          sum(duration_seconds) as total_seconds
        FROM game_results
        WHERE user_id = '${userId}' AND timestamp >= now() - INTERVAL 7 DAY
        GROUP BY date ORDER BY date
      `).toPromise();

      // Domain performance
      const domainResult = await clickhouse.query(`
        SELECT
          cognitive_domain,
          avg(score) as avg_score,
          avg(accuracy) as avg_accuracy
        FROM game_results
        WHERE user_id = '${userId}' AND timestamp >= now() - INTERVAL 7 DAY
        GROUP BY cognitive_domain
      `).toPromise();

      reply.send({
        success: true,
        data: {
          period: 'weekly',
          games: gamesResult,
          activity: activityResult,
          domains: domainResult,
        },
      });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Report generation failed' },
      });
    }
  });

  // Research export (anonymized)
  app.get('/reports/research', async (request, reply) => {
    const query = request.query as { start_date?: string; end_date?: string; format?: string };

    try {
      let sql = `
        SELECT
          toDate(timestamp) as date,
          game_id,
          cognitive_domain,
          avg(score) as avg_score,
          avg(accuracy) as avg_accuracy,
          avg(reaction_time_ms) as avg_reaction_ms,
          avg(difficulty_level) as avg_difficulty,
          count() as sample_size
        FROM game_results
        WHERE timestamp >= '${query.start_date || '2024-01-01'}'
          AND timestamp <= '${query.end_date || '2099-12-31'}'
      `;
      sql += ` GROUP BY date, game_id, cognitive_domain ORDER BY date`;

      const result = await clickhouse.query(sql).toPromise();

      if (query.format === 'csv') {
        const csv = convertToCSV(result);
        reply.header('Content-Type', 'text/csv');
        reply.header('Content-Disposition', 'attachment; filename="research-data.csv"');
        return reply.send(csv);
      }

      reply.send({ success: true, data: result });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Research export failed' },
      });
    }
  });

  // Admin overview
  app.get('/reports/overview', async (request, reply) => {
    try {
      const dau = await clickhouse.query(`
        SELECT uniqExact(user_id) as dau
        FROM events
        WHERE timestamp >= now() - INTERVAL 1 DAY
          AND event_type = 'session_start'
      `).toPromise();

      const mau = await clickhouse.query(`
        SELECT uniqExact(user_id) as mau
        FROM events
        WHERE timestamp >= now() - INTERVAL 30 DAY
          AND event_type = 'session_start'
      `).toPromise();

      const totalGames = await clickhouse.query(`
        SELECT count() as total FROM game_results WHERE timestamp >= now() - INTERVAL 30 DAY
      `).toPromise();

      const avgSession = await clickhouse.query(`
        SELECT avg(duration_seconds) as avg_duration FROM game_results WHERE timestamp >= now() - INTERVAL 7 DAY
      `).toPromise();

      reply.send({
        success: true,
        data: {
          dau: dau[0]?.dau || 0,
          mau: mau[0]?.mau || 0,
          totalGames30d: totalGames[0]?.total || 0,
          avgSessionDuration7d: Math.round(avgSession[0]?.avg_duration || 0),
        },
      });
    } catch (err) {
      app.log.error(err);
      reply.status(500).send({
        success: false,
        error: { code: 'DB_ERROR', message: 'Overview failed' },
      });
    }
  });
}

function convertToCSV(rows: any[]): string {
  if (rows.length === 0) return '';
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map((row) =>
      headers.map((h) => {
        const val = row[h];
        if (typeof val === 'string' && val.includes(',')) return `"${val}"`;
        return val;
      }).join(',')
    ),
  ].join('\n');
  return csv;
}
