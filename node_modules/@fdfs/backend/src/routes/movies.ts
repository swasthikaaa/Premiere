import express, { Request, Response } from 'express';
import Movie from '../models/Movie';

const router = express.Router();

// Get all movies
router.get('/', async (req: Request, res: Response) => {
    try {
        const movies = await Movie.find().sort({ releaseDate: 1 });
        res.json(movies);
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// Get single movie
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ error: 'Movie not found' });
        res.json(movie);
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to fetch movie' });
    }
});

// Create movie (Admin only)
router.post('/', async (req: Request, res: Response) => {
    try {
        const movie = new Movie(req.body);
        await movie.save();
        res.status(201).json(movie);
    } catch (err: any) {
        res.status(400).json({ error: 'Failed to create movie' });
    }
});

// Update movie
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) return res.status(404).json({ error: 'Movie not found' });
        res.json(movie);
    } catch (err: any) {
        res.status(400).json({ error: 'Failed to update movie' });
    }
});

// Delete movie
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ error: 'Movie not found' });
        res.json({ message: 'Movie deleted successfully' });
    } catch (err: any) {
        res.status(500).json({ error: 'Failed to delete movie' });
    }
});

export default router;
