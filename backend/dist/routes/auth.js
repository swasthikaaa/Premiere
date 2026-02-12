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
const User_1 = __importDefault(require("../models/User"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const emailTemplates_1 = require("../utils/emailTemplates");
const router = express_1.default.Router();
// Register ...
router.post('/register', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("Register Attempt:", req.body);
        const { email, password, name, role, fanClubName } = req.body;
        const existingUser = yield User_1.default.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const user = new User_1.default({ email, password, name, role, fanClubName });
        yield user.save();
        res.status(201).json({ message: 'User registered' });
    }
    catch (error) {
        console.error("Registration Error:", error);
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email already in use' });
        }
        res.status(500).json({ error: 'Registration failed', details: error.message || error });
    }
}));
// Login ...
router.post('/login', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        const user = yield User_1.default.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
    }
    catch (error) {
        res.status(500).json({ error: 'Login failed' });
    }
}));
// Forgot Password - Send OTP
router.post('/forgot-password', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email } = req.body;
        const user = yield User_1.default.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetOtp = otp;
        user.resetOtpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry
        yield user.save();
        const transporter = nodemailer_1.default.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });
        yield transporter.sendMail({
            from: `"FDFS Premiere" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Your Password Reset OTP - FDFS Premiere',
            text: `Your OTP for password reset is: ${otp}. It expires in 10 minutes.`,
            html: (0, emailTemplates_1.getOtpEmailTemplate)(otp)
        });
        res.json({ message: 'OTP sent to email' });
    }
    catch (error) {
        console.error("Forgot Pass Error:", error);
        res.status(500).json({ error: 'Failed to send OTP', details: error.message || error });
    }
}));
// Verify OTP
router.post('/verify-otp', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, otp } = req.body;
        const user = yield User_1.default.findOne({
            email,
            resetOtp: otp,
            resetOtpExpiry: { $gt: new Date() }
        });
        if (!user) {
            return res.status(400).json({ error: 'Invalid or expired OTP' });
        }
        res.json({ message: 'OTP verified' });
    }
    catch (error) {
        res.status(500).json({ error: 'Verification failed' });
    }
}));
// Reset Password
router.post('/reset-password', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, otp, newPassword } = req.body;
        const user = yield User_1.default.findOne({
            email,
            resetOtp: otp,
            resetOtpExpiry: { $gt: new Date() }
        });
        if (!user) {
            return res.status(400).json({ error: 'Verification expired. Please restart.' });
        }
        user.password = newPassword;
        user.resetOtp = undefined;
        user.resetOtpExpiry = undefined;
        yield user.save();
        res.json({ message: 'Password reset successful' });
    }
    catch (error) {
        res.status(500).json({ error: 'Reset failed' });
    }
}));
exports.default = router;
