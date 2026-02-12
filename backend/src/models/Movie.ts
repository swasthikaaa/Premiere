import mongoose, { Schema, Document } from 'mongoose';

export interface IMovie extends Document {
    title: string;
    description: string;
    posterUrl: string;
    releaseDate: Date;
    runtime: number; // minutes
    genre: string[];
    fdfsStatus?: string;
    fanClubOnly?: boolean;
}

const MovieSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    posterUrl: { type: String },
    releaseDate: { type: Date, required: true },
    runtime: { type: Number },
    genre: [{ type: String }],
    fdfsStatus: { type: String, default: 'upcoming' },
    fanClubOnly: { type: Boolean, default: false },
}, { timestamps: true });

// Prevent model overwrite in development
export default mongoose.models.Movie || mongoose.model<IMovie>('Movie', MovieSchema);
