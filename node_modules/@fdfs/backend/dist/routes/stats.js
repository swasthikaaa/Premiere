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
const Movie_1 = __importDefault(require("../models/Movie"));
const router = express_1.default.Router();
router.get('/summary', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bookings = yield Booking_1.default.find({ status: 'confirmed' });
        const totalRevenue = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
        const totalBookings = bookings.length;
        const pendingApprovals = yield Booking_1.default.countDocuments({ status: 'pending' });
        const movieCount = yield Movie_1.default.countDocuments();
        res.json({
            totalRevenue,
            totalBookings,
            pendingApprovals,
            movieCount
        });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
}));
exports.default = router;
