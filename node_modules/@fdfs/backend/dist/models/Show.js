"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const SeatSchema = new mongoose_1.Schema({
    seatId: { type: String, required: true },
    status: { type: String, enum: ['available', 'locked', 'booked'], default: 'available' },
    lockedBy: { type: String }, // User ID preferably
    lockedAt: { type: Date },
    price: { type: Number, required: true }
}, { _id: false }); // No _id for subdoc to save space if seatId is unique within show
const ShowSchema = new mongoose_1.Schema({
    movieId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Movie', required: true },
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
exports.default = mongoose_1.default.models.Show || mongoose_1.default.model('Show', ShowSchema);
