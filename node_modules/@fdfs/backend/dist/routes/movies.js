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
const Movie_1 = __importDefault(require("../models/Movie"));
const router = express_1.default.Router();
// Get all movies
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const movies = yield Movie_1.default.find().sort({ releaseDate: 1 });
        res.json(movies);
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
}));
// Get single movie
router.get('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const movie = yield Movie_1.default.findById(req.params.id);
        if (!movie)
            return res.status(404).json({ error: 'Movie not found' });
        res.json(movie);
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to fetch movie' });
    }
}));
// Create movie (Admin only)
router.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const movie = new Movie_1.default(req.body);
        yield movie.save();
        res.status(201).json(movie);
    }
    catch (err) {
        res.status(400).json({ error: 'Failed to create movie' });
    }
}));
// Update movie
router.put('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const movie = yield Movie_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie)
            return res.status(404).json({ error: 'Movie not found' });
        res.json(movie);
    }
    catch (err) {
        res.status(400).json({ error: 'Failed to update movie' });
    }
}));
// Delete movie
router.delete('/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const movie = yield Movie_1.default.findByIdAndDelete(req.params.id);
        if (!movie)
            return res.status(404).json({ error: 'Movie not found' });
        res.json({ message: 'Movie deleted successfully' });
    }
    catch (err) {
        res.status(500).json({ error: 'Failed to delete movie' });
    }
}));
exports.default = router;
