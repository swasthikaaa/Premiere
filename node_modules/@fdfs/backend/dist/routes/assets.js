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
const Asset_1 = __importDefault(require("../models/Asset"));
const router = express_1.default.Router();
// Get all assets
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const assets = yield Asset_1.default.find({ active: true });
        res.json(assets);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch assets' });
    }
}));
// Update or create an asset
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { key, url, location } = req.body;
        // Find existing by key and update, or create new
        const asset = yield Asset_1.default.findOneAndUpdate({ key }, { url, location, active: true }, { upsert: true, new: true });
        res.json(asset);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to save asset' });
    }
}));
// Get asset by key
router.get('/:key', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const asset = yield Asset_1.default.findOne({ key: req.params.key, active: true });
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }
        res.json(asset);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch asset' });
    }
}));
exports.default = router;
