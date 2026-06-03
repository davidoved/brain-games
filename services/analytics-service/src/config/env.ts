import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().default('8002').transform(Number),
  CLICKHOUSE_URL: z.string().default('http://localhost:8123'),
  CLICKHOUSE_DB: z.string().default('da_brain_analytics'),
  CLICKHOUSE_USER: z.string().default('da_brain'),
  CLICKHOUSE_PASSWORD: z.string().default('dev_password'),
  API_SECRET: z.string().min(16).default('analytics-secret-change-in-production'),
});

export const env = envSchema.parse(process.env);
