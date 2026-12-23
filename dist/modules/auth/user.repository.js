import { User } from '../../models/User.js';
export const userRepository = {
    findByEmail(email) {
        return User.findOne({ email: email.toLowerCase() });
    },
    findByEmailLean(email) {
        return User.findOne({ email: email.toLowerCase() }).lean();
    },
    findByIdPublic(userId) {
        return User.findById(userId).select('-passwordHash').lean();
    },
    findManyByIds(userIds) {
        return User.find({ _id: { $in: userIds } })
            .select('name email avatarColor')
            .lean();
    },
    create(data) {
        return User.create(data);
    },
};
