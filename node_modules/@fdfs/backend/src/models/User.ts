import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    email: string;
    password?: string;
    role: 'admin' | 'fan_club_leader' | 'public';
    fanClubName?: string;
    name: string;
    resetOtp?: string;
    resetOtpExpiry?: Date;
}

const UserSchema: Schema = new Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'fan_club_leader', 'public'], default: 'public' },
    fanClubName: { type: String }, // Only for fan_club_leader
    name: { type: String, required: true },
    resetOtp: { type: String },
    resetOtpExpiry: { type: Date },
}, { timestamps: true });

// Prevent model overwrite in development
export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
