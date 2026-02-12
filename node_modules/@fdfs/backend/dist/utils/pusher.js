"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pusher = void 0;
const pusher_1 = __importDefault(require("pusher"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.pusher = new pusher_1.default({
    appId: process.env.PUSHER_APP_ID || "app-id",
    key: process.env.PUSHER_KEY || "app-key",
    secret: process.env.PUSHER_SECRET || "app-secret",
    cluster: process.env.PUSHER_CLUSTER || "ap2",
    useTLS: true,
});
