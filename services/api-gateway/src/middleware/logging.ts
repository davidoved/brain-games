import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';

interface LogEntry {
  timestamp: string;
  level: string;
  method: string;
  url: string;
  statusCode: number;
  responseTime: number;
  userId?: string;
  ip: string;
  userAgent: string;
  error?: string;
}

export function registerLoggingMiddleware(app: FastifyInstance) {
  app.addHook('onResponse', async (request: FastifyRequest, reply: FastifyReply) => {
    const logEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      level: reply.statusCode >= 500 ? 'error' : reply.statusCode >= 400 ? 'warn' : 'info',
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      responseTime: reply.elapsedTime,
      userId: (request.user as any)?.userId,
      ip: request.ip,
      userAgent: request.headers['user-agent'] || 'unknown',
    };

    // Structured logging
    app.log[logEntry.level](logEntry);
  });

  app.addHook('onError', async (request: FastifyRequest, _reply: FastifyReply, error: Error) => {
    app.log.error({
      timestamp: new Date().toISOString(),
      level: 'error',
      method: request.method,
      url: request.url,
      ip: request.ip,
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });
  });
}

// Health check endpoint with detailed status
export async function detailedHealthCheck() {
  const checks = {
    database: await checkDatabase(),
    redis: await checkRedis(),
    aiEngine: await checkAIEngine(),
    analyticsService: await checkAnalyticsService(),
  };

  const allHealthy = Object.values(checks).every((c) => c.status === 'ok');

  return {
    status: allHealthy ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    uptime: process.uptime(),
    checks,
  };
}

async function checkDatabase(): Promise<{ status: string; latency?: number }> {
  const start = Date.now();
  try {
    // Placeholder - actual check would query postgres
    return { status: 'ok', latency: Date.now() - start };
  } catch {
    return { status: 'error' };
  }
}

async function checkRedis(): Promise<{ status: string; latency?: number }> {
  const start = Date.now();
  try {
    // Placeholder - actual check would ping redis
    return { status: 'ok', latency: Date.now() - start };
  } catch {
    return { status: 'error' };
  }
}

async function checkAIEngine(): Promise<{ status: string; latency?: number }> {
  const start = Date.now();
  try {
    // Placeholder
    return { status: 'ok', latency: Date.now() - start };
  } catch {
    return { status: 'error' };
  }
}

async function checkAnalyticsService(): Promise<{ status: string; latency?: number }> {
  const start = Date.now();
  try {
    // Placeholder
    return { status: 'ok', latency: Date.now() - start };
  } catch {
    return { status: 'error' };
  }
}
