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
const mongoose_1 = __importDefault(require("mongoose"));
const Movie_1 = __importDefault(require("./models/Movie"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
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
function seed() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield mongoose_1.default.connect(MONGODB_URI);
            console.log('Connected to MongoDB');
            yield Movie_1.default.deleteMany({});
            yield Movie_1.default.insertMany(movies);
            console.log('Database seeded!');
            process.exit();
        }
        catch (err) {
            console.error('Seeding failed:', err);
            process.exit(1);
        }
    });
}
seed();
