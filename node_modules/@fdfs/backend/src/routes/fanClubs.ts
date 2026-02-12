import express, { Request, Response } from 'express';

const router = express.Router();

const MOCK_FAN_CLUBS = [
    {
        id: 1,
        name: 'Thalapathy Vijay Makkal Iyakkam',
        location: 'Chennai',
        members: 125000,
        nextShow: 'Devara Part 1',
        image: 'https://images.unsplash.com/photo-1549488497-6003080ff524?q=80&w=2070',
        rank: 1,
        tier: 'Diamond'
    },
    {
        id: 2,
        name: 'AK Fans Club - Madurai',
        location: 'Madurai',
        members: 89000,
        nextShow: 'VidaaMuyarchi',
        image: 'https://images.unsplash.com/photo-1514525253440-b393452f8729?q=80&w=2066',
        rank: 2,
        tier: 'Platinum'
    }
];

router.get('/', (req: Request, res: Response) => {
    res.json(MOCK_FAN_CLUBS);
});

export default router;
