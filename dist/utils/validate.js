import { sendError } from './response.js';
export function parseBody(schema, body, res) {
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
        sendError(res, parsed.error.flatten(), 400);
        return null;
    }
    return parsed.data;
}
