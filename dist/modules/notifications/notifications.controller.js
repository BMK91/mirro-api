import { notificationService } from './notifications.service.js';
import { sendError, sendSuccess } from '../../utils/response.js';
import { HTTP_STATUS } from '../../constants/httpStatus.js';
export const notificationController = {
    async markRead(req, res) {
        const updated = await notificationService.markRead(req.params.id, req.user.userId);
        if (!updated) {
            sendError(res, 'Notification not found', HTTP_STATUS.NOT_FOUND);
            return;
        }
        sendSuccess(res, { notification: updated });
    },
};
