import express, { Request, Response } from 'express';
import Asset from '../models/Asset';

const router = express.Router();

// Get all assets
router.get('/', async (req: Request, res: Response) => {
    try {
        const assets = await Asset.find({ active: true });
        res.json(assets);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch assets' });
    }
});

// Update or create an asset
router.post('/', async (req: Request, res: Response) => {
    try {
        const { key, url, location } = req.body;

        // Find existing by key and update, or create new
        const asset = await Asset.findOneAndUpdate(
            { key },
            { url, location, active: true },
            { upsert: true, new: true }
        );

        res.json(asset);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save asset' });
    }
});

// Get asset by key
router.get('/:key', async (req: Request, res: Response) => {
    try {
        const asset = await Asset.findOne({ key: req.params.key, active: true });
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }
        res.json(asset);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch asset' });
    }
});

export default router;
