import express, { Request, Response } from 'express';
import User from '../models/User';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import { getOtpEmailTemplate } from '../utils/emailTemplates';

const router = express.Router();

// Register ...
router.post('/register', async (req: Request, res: Response) => {
    try {
        console.log("Register Attempt:", req.body);
        const { email, password, name, role, fanClubName } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        const user = new User({ email, password, name, role, fanClubName });
        await user.save();
        res.status(201).json({ message: 'User registered' });
    } catch (error: any) {
        console.error("Registration Error:", error);
        if (error.code === 11000) {
            return res.status(400).json({ error: 'Email already in use' });
        }
        res.status(500).json({ error: 'Registration failed', details: error.message || error });
    }
});

// Login ...
router.post('/login', async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret', { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
    } catch (error: any) {
        res.status(500).json({ error: 'Login failed' });
    }
});

// Forgot Password - Send OTP
router.post('/forgot-password', async (req: Request, res: Response) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetOtp = otp;
        user.resetOtpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes expiry

        await user.save();

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: `"FDFS Premiere" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: 'Your Password Reset OTP - FDFS Premiere',
            text: `Your OTP for password reset is: ${otp}. It expires in 10 minutes.`,
            html: getOtpEmailTemplate(otp)
        });

        res.json({ message: 'OTP sent to email' });
    } catch (error: any) {
        console.error("Forgot Pass Error:", error);
        res.status(500).json({ error: 'Failed to send OTP', details: error.message || error });
    }
});

// Verify OTP
router.post('/verify-otp', async (req: Request, res: Response) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({
            email,
            resetOtp: otp,
            resetOtpExpiry: { $gt: new Date() }
        });

        if (!user) {
            return res.status(400).json({ error: 'Invalid or expired OTP' });
        }

        res.json({ message: 'OTP verified' });
    } catch (error: any) {
        res.status(500).json({ error: 'Verification failed' });
    }
});

// Reset Password
router.post('/reset-password', async (req: Request, res: Response) => {
    try {
        const { email, otp, newPassword } = req.body;
        const user = await User.findOne({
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
        await user.save();

        res.json({ message: 'Password reset successful' });
    } catch (error: any) {
        res.status(500).json({ error: 'Reset failed' });
    }
});

export default router;
