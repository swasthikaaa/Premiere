import mongoose, { Schema, Document } from 'mongoose';

export interface IBooking extends Document {
    showId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    seatIds: string[]; // ["A1", "A2"]
    totalPrice: number;
    status: 'pending' | 'confirmed' | 'cancelled';
    stripePaymentId?: string;
    bookingRef: string; // FDFS-XYZ-123
}

const BookingSchema: Schema = new Schema({
    showId: { type: Schema.Types.ObjectId, ref: 'Show', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    seatIds: [{ type: String, required: true }],
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'cancelled'], default: 'pending' },
    stripePaymentId: { type: String },
    bookingRef: { type: String, unique: true },
}, { timestamps: true });

// Prevent model overwrite in development
export default mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);
