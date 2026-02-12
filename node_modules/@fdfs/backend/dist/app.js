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
exports.connectDB = exports.app = exports.pusher = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const pusher_1 = __importDefault(require("pusher"));
dotenv_1.default.config();
const app = (0, express_1.default)();
exports.app = app;
const auth_1 = __importDefault(require("./routes/auth"));
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use('/api/auth', auth_1.default);
// Health
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'FDFS Backend Service Running' });
});
// Database Connection
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    if (mongoose_1.default.connection.readyState >= 1)
        return;
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI is not defined');
        }
        yield mongoose_1.default.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    }
    catch (error) {
        console.error('MongoDB Connection Error:', error);
    }
});
exports.connectDB = connectDB;
// Pusher Configuration
exports.pusher = new pusher_1.default({
    appId: process.env.PUSHER_APP_ID || "app-id",
    key: process.env.PUSHER_KEY || "key",
    secret: process.env.PUSHER_SECRET || "secret",
    cluster: process.env.PUSHER_CLUSTER || "cluster",
    useTLS: true,
});
// Routes Placeholder
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'FDFS Backend Service Running' });
});
