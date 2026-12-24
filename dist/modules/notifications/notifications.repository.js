import { Notification } from '../../models/Notification.js';
export const notificationRepository = {
    createMany(items) {
        if (items.length === 0)
            return Promise.resolve([]);
        return Notification.insertMany(items);
    },
    markRead(notificationId, userId) {
        return Notification.findOneAndUpdate({ _id: notificationId, userId }, { $set: { read: true } }, { new: true }).lean();
    },
};
