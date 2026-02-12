"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
const MOCK_THEATRES = [
    { id: 1, name: 'PVR Sathyam', location: 'Royapettah', screens: 6, facilities: ['Dolby Atmos', 'RGB Laser', 'IMAX'], nextPremiere: 'Devara (FDFS)' },
    { id: 2, name: 'Rohini Silver Screens', location: 'Koyambedu', screens: 7, facilities: ['RGB Laser', 'Qube', '4K'], nextPremiere: 'Kanguva (FDFS)' },
    { id: 3, name: 'Vettri Theatres', location: 'Chromepet', screens: 5, facilities: ['Dolby Atmos', 'Barco 4K'], nextPremiere: 'VidaaMuyarchi (FDFS)' },
];
router.get('/', (req, res) => {
    res.json(MOCK_THEATRES);
});
exports.default = router;
