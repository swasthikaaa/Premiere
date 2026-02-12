import mongoose, { Schema, Document } from 'mongoose';

export interface IAsset extends Document {
    key: string;       // e.g., 'hero_banner', 'logo', etc.
    url: string;       // The image URL
    location: string;  // e.g., 'hero', 'movie_posters', etc.
    active: boolean;
}

const AssetSchema: Schema = new Schema({
    key: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    location: { type: String, required: true },
    active: { type: Boolean, default: true },
}, { timestamps: true });

export default mongoose.models.Asset || mongoose.model<IAsset>('Asset', AssetSchema);
