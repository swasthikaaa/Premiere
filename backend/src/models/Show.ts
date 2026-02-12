import mongoose, { Schema, Document } from 'mongoose';

export interface ISeatStatus {
    seatId: string; // e.g. "A1", "A2"
    status: 'available' | 'locked' | 'booked';
    lockedBy?: string; // userId or bookingRef
    lockedAt?: Date;
    price: number; // seat specific price (dynamic pricing support)
}

export interface IShow extends Document {
    movieId: mongoose.Types.ObjectId;
    theatreName: string;
    screenName: string;
    startTime: Date;
    totalSeats: number;
    availableSeats: number;
    seats: ISeatStatus[]; // Flatter structure for query or Matrix? Flat is easier for query
    isFdfs: boolean;
    fanClubReleaseTime: Date; // Early access
    publicReleaseTime: Date;
    pricingTier: 'gold' | 'silver' | 'prime'; // Base pricing config
}

const SeatSchema = new Schema({
    seatId: { type: String, required: true },
    status: { type: String, enum: ['available', 'locked', 'booked'], default: 'available' },
    lockedBy: { type: String }, // User ID preferably
    lockedAt: { type: Date },
    price: { type: Number, required: true }
}, { _id: false }); // No _id for subdoc to save space if seatId is unique within show

const ShowSchema: Schema = new Schema({
    movieId: { type: Schema.Types.ObjectId, ref: 'Movie', required: true },
    theatreName: { type: String, required: true },
    screenName: { type: String, required: true },
    startTime: { type: Date, required: true },
    totalSeats: { type: Number, required: true },
    availableSeats: { type: Number, required: true }, // Cached count
    seats: [SeatSchema], // Array of seat objects
    isFdfs: { type: Boolean, default: false },
    fanClubReleaseTime: { type: Date }, // When fan club can book
    publicReleaseTime: { type: Date, required: true },
    pricingTier: { type: String, default: 'prime' }
}, { timestamps: true });

// Index for query performance
ShowSchema.index({ movieId: 1, startTime: 1 });
ShowSchema.index({ "seats.status": 1 });

// Prevent model overwrite in development
export default mongoose.models.Show || mongoose.model<IShow>('Show', ShowSchema);
