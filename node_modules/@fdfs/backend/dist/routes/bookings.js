"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Booking_1 = __importDefault(require("../models/Booking"));
const Show_1 = __importDefault(require("../models/Show"));
const pusher_1 = require("../utils/pusher");
const router = express_1.default.Router();
// Get bookings for user
router.get('/user/:userId', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bookings = yield Booking_1.default.find({ userId: req.params.userId }).populate('showId');
        res.json(bookings);
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch bookings' });
    }
}));
// Create booking
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // Basic transactional logic using session would be ideal for seat booking
    try {
        const { showId, userId, seatIds, totalPrice } = req.body;
        // Check if seats are available
        const show = yield Show_1.default.findById(showId);
        if (!show)
            return res.status(404).json({ error: 'Show not found' });
        // Validate seats
        const seatsToBook = show.seats.filter((s) => seatIds.includes(s.seatId));
        const alreadyBooked = seatsToBook.some((s) => s.status === 'booked');
        if (alreadyBooked) {
            return res.status(400).json({ error: 'Some seats already booked' });
        }
        // Update seat status
        show.seats = show.seats.map((s) => seatIds.includes(s.seatId) ? Object.assign(Object.assign({}, s), { status: 'booked', lockedBy: userId }) : s);
        yield show.save();
        // Create booking record
        const booking = new Booking_1.default({
            showId,
            userId,
            seatIds,
            totalPrice,
            status: 'confirmed',
            bookingRef: `FDFS-${Date.now()}`
        });
        yield booking.save();
        // Emitting real-time update
        pusher_1.pusher.trigger(`show-${showId}`, 'booking-confirmed', { seatIds });
        res.status(201).json(booking);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Booking failed' });
    }
}));
exports.default = router;
