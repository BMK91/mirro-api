import mongoose, { Schema } from 'mongoose';
const UserSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    avatarColor: { type: String, default: '#3b82f6' },
}, { timestamps: true });
export const User = mongoose.model('User', UserSchema);
