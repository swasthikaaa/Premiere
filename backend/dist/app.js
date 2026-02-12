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
exports.app = exports.connectDB = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_1 = __importDefault(require("./routes/auth"));
const movies_1 = __importDefault(require("./routes/movies"));
const bookings_1 = __importDefault(require("./routes/bookings"));
const theatres_1 = __importDefault(require("./routes/theatres"));
const fanClubs_1 = __importDefault(require("./routes/fanClubs"));
const stats_1 = __importDefault(require("./routes/stats"));
const assets_1 = __importDefault(require("./routes/assets"));
dotenv_1.default.config();
const app = (0, express_1.default)();
exports.app = app;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ limit: '10mb', extended: true }));
// Pusher configuration moved to utils/pusher.ts
// Routes
app.use('/api/auth', auth_1.default);
app.use('/api/movies', movies_1.default);
app.use('/api/bookings', bookings_1.default);
app.use('/api/theatres', theatres_1.default);
app.use('/api/fan-clubs', fanClubs_1.default);
app.use('/api/stats', stats_1.default);
app.use('/api/assets', assets_1.default);
// Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});
// Database connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fdfs-premiere';
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    if (mongoose_1.default.connection.readyState >= 1)
        return;
    try {
        yield mongoose_1.default.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
    }
    catch (err) {
        console.error('MongoDB connection error:', err);
    }
});
exports.connectDB = connectDB;
(0, exports.connectDB)();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
exports.default = app;
