import 'dotenv/config';
export declare const env: {
    NODE_ENV: "development" | "production" | "test";
    PORT: number;
    CORS_ORIGIN: string;
    MONGODB_URI: string;
    REDIS_URL: string;
    JWT_SECRET: string;
    ENABLE_EVAL_HOOKS: boolean;
    OWNER_EMAIL: string;
    OWNER_PASSWORD: string;
};
