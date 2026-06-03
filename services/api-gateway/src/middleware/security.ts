import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
};

export function registerSecurityMiddleware(app: FastifyInstance) {
  // Add security headers to all responses
  app.addHook('onSend', async (_request, reply, _payload) => {
    Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
      reply.header(key, value);
    });
  });

  // Request validation middleware
  app.addHook('onRequest', async (request: FastifyRequest, reply: FastifyReply) => {
    // Block requests without valid origin in production
    const origin = request.headers.origin;
    const isProduction = process.env.NODE_ENV === 'production';

    if (isProduction && origin) {
      const allowedOrigins = (process.env.ALLOWED_ORIGINS || '').split(',');
      if (!allowedOrigins.includes(origin)) {
        reply.status(403).send({
          success: false,
          error: { code: 'FORBIDDEN_ORIGIN', message: 'Origin not allowed' },
        });
        return;
      }
    }

    // Log suspicious requests
    const userAgent = request.headers['user-agent'] || '';
    if (userAgent.includes('sqlmap') || userAgent.includes('nikto') || userAgent.includes('nmap')) {
      app.log.warn(`Suspicious user agent detected: ${userAgent} from ${request.ip}`);
      reply.status(403).send({
        success: false,
        error: { code: 'BLOCKED', message: 'Request blocked' },
      });
      return;
    }
  });
}

// Input sanitization helper
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim()
    .slice(0, 1000);
}

// Rate limit configuration by route
export const rateLimitConfig = {
  public: { max: 100, timeWindow: '1 minute' },
  auth: { max: 10, timeWindow: '5 minutes' },
  api: { max: 1000, timeWindow: '1 minute' },
  webhook: { max: 50, timeWindow: '1 minute' },
};
