import 'dotenv/config';
import { z } from 'zod';
const EnvSchema = z.object({
    // Server
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(4000),
    CORS_ORIGIN: z.string().min(1).default('http://localhost:3000'),
    // Database & Cache
    MONGODB_URI: z.string().min(1).default('mongodb://localhost:27017/mirro'),
    REDIS_URL: z.string().min(1).default('redis://localhost:6379'),
    // Authentication
    JWT_SECRET: z.string().min(1).default('a6c0e6db4f3af2b4f8514f6fc8758927'),
    // Evaluation / Test Hooks
    ENABLE_EVAL_HOOKS: z
        .string()
        .default('false')
        .transform((v) => v === 'true'),
    // Seed Data
    OWNER_EMAIL: z.string().email().default('bmk@test.com'),
    OWNER_PASSWORD: z.string().min(6).default('cec966904dd8b8d41eca340f3385396d'),
});
export const env = EnvSchema.parse(process.env);
