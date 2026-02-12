import mongoose from 'mongoose';
import Movie from './models/Movie';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fdfs-premiere';

const movies = [
    {
        title: 'Devara Part 1',
        description: 'A high-octane action spectacle starring NTR Jr.',
        posterUrl: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=2070&auto=format&fit=crop',
        releaseDate: '2026-03-27',
        runtime: 175,
        genre: ['Action', 'Drama'],
        fanClubOnly: true
    },
    {
        title: 'VidaaMuyarchi',
        description: 'The return of AK in a high-speed thriller.',
        posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop',
        releaseDate: '2026-04-30',
        runtime: 160,
        genre: ['Thriller', 'Action'],
        fdfsStatus: 'booking_open'
    },
    {
        title: 'Kanguva',
        description: 'A period action film across centuries.',
        posterUrl: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop',
        releaseDate: '2026-05-15',
        runtime: 165,
        genre: ['Action', 'Fantasy']
    }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        await Movie.deleteMany({});
        await Movie.insertMany(movies);

        console.log('Database seeded!');
        process.exit();
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
