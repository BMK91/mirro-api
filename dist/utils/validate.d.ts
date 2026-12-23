import type { Response } from 'express';
import type { ZodTypeAny, z } from 'zod';
export declare function parseBody<S extends ZodTypeAny>(schema: S, body: unknown, res: Response): z.output<S> | null;
