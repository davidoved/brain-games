import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('3000').transform(Number),
  DATABASE_URL: z.string().default('postgresql://da_brain:dev_password@localhost:5432/da_brain_dev'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  JWT_SECRET: z.string().min(32).default('dev-jwt-secret-change-in-production-32chars!'),
  JWT_REFRESH_SECRET: z.string().min(32).default('dev-refresh-secret-change-in-production!'),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  SUPABASE_URL: z.string().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  AI_ENGINE_URL: z.string().default('http://localhost:8001'),
  ANALYTICS_SERVICE_URL: z.string().default('http://localhost:8002'),
});

export const env = envSchema.parse(process.env);
