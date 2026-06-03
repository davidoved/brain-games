import Fastify from 'fastify';
import cors from '@fastify/cors';
import { env } from './config/env.js';
import { clickhouse } from './db/clickhouse.js';
import { registerEventRoutes } from './routes/events.js';
import { registerReportRoutes } from './routes/reports.js';

const app = Fastify({
  logger: {
    level: env.NODE_ENV === 'development' ? 'debug' : 'info',
    transport: env.NODE_ENV === 'development' ? { target: 'pino-pretty', options: { colorize: true } } : undefined,
  },
});

async function main() {
  await app.register(cors, { origin: true, credentials: true });

  await registerEventRoutes(app);
  await registerReportRoutes(app);

  app.get('/health', async () => ({ status: 'ok', service: 'analytics' }));

  try {
    await app.listen({ port: env.PORT, host: '0.0.0.0' });
    app.log.info(`Analytics Service running on http://localhost:${env.PORT}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

main();
