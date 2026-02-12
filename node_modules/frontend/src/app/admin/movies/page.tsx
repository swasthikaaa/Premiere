"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash, Edit, Save, X, Calendar, Film, DollarSign, Clock, Star, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface Movie {
    _id: string;
    title: string;
    description: string;
    posterUrl: string;
    releaseDate: string;
    runtime: number;
    genre: string[];
    isFdfsOpen?: boolean;
    fdfsStatus?: string;
    fanClubOnly?: boolean;
}

// Mock initial data - now empty as per requirements
const INITIAL_MOVIES: Movie[] = [];

export default function AdminMovies() {
    const router = useRouter();
    const [movies, setMovies] = useState<Movie[]>(INITIAL_MOVIES);
    const [isEditing, setIsEditing] = useState(false);

    const emptyMovie = {
        title: '',
        description: '',
        posterUrl: '',
        releaseDate: '',
        runtime: 0,
        genre: [],
        isFdfsOpen: false,
        fanClubOnly: false
    };

    const [currentMovie, setCurrentMovie] = useState<Partial<Movie>>(emptyMovie);

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'admin') {
            router.push('/');
            return;
        }
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        try {
            const res = await fetch('/api/movies');
            const data = await res.json();
            if (Array.isArray(data)) {
                setMovies(data);
            }
        } catch (err) {
            console.error('Failed to fetch movies:', err);
        }
    };

    const handleSave = async () => {
        try {
            const method = currentMovie._id ? 'PUT' : 'POST';
            const url = currentMovie._id ? `/api/movies/${currentMovie._id}` : '/api/movies';

            // Map isFdfsOpen to fdfsStatus if needed
            const payload = {
                ...currentMovie,
                fdfsStatus: currentMovie.isFdfsOpen ? 'booking_open' : 'upcoming'
            };

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                fetchMovies();
                setIsEditing(false);
                setCurrentMovie(emptyMovie);
            }
        } catch (err) {
            console.error('Failed to save movie:', err);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this movie?')) {
            try {
                const res = await fetch(`/api/movies/${id}`, { method: 'DELETE' });
                if (res.ok) {
                    fetchMovies();
                }
            } catch (err) {
                console.error('Failed to delete movie:', err);
            }
        }
    };

    return (
        <div className="min-h-screen bg-transparent p-10 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black mb-2 font-montserrat uppercase tracking-tight flex items-center gap-3">
                            <Film className="w-8 h-8 text-violet-500" />
                            Manage Movies
                        </h1>
                        <p className="text-gray-400">Add, edit, or remove movie listings from the platform.</p>
                    </div>
                    <button
                        onClick={() => { setCurrentMovie(emptyMovie); setIsEditing(true); }}
                        className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20"
                    >
                        <Plus className="w-5 h-5" /> Add Movie
                    </button>
                </div>

                {isEditing && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-gray-900 p-6 rounded-2xl w-full max-w-lg border border-gray-800 shadow-2xl relative max-h-[90vh] flex flex-col">
                            <button onClick={() => setIsEditing(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10 bg-black/50 p-1 rounded-full">
                                <X className="w-5 h-5" />
                            </button>

                            <h2 className="text-xl font-bold mb-4 pr-10">{currentMovie._id ? 'Edit Movie' : 'Add New Movie'}</h2>

                            <div className="overflow-y-auto pr-2 custom-scrollbar">
                                <div className="space-y-4 pb-4">
                                    <div className="grid grid-cols-1 gap-4">
                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Title</label>
                                            <input
                                                value={currentMovie.title || ''}
                                                onChange={e => setCurrentMovie({ ...currentMovie, title: e.target.value })}
                                                className="w-full bg-black/50 border border-gray-700 rounded p-2.5 text-sm focus:border-violet-500 outline-none"
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Release Date</label>
                                                <input
                                                    type="date"
                                                    value={currentMovie.releaseDate || ''}
                                                    onChange={e => setCurrentMovie({ ...currentMovie, releaseDate: e.target.value })}
                                                    className="w-full bg-black/50 border border-gray-700 rounded p-2.5 text-xs focus:border-violet-500 outline-none"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Runtime (mins)</label>
                                                <input
                                                    type="number"
                                                    value={currentMovie.runtime || ''}
                                                    onChange={e => setCurrentMovie({ ...currentMovie, runtime: parseInt(e.target.value) })}
                                                    className="w-full bg-black/50 border border-gray-700 rounded p-2.5 text-sm focus:border-violet-500 outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-2 px-1">Movie Poster Asset</label>
                                            <div className="relative group/poster overflow-hidden rounded-2xl border-2 border-dashed border-gray-800 bg-[#080808] hover:border-violet-500/40 transition-all duration-500">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={e => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            const url = URL.createObjectURL(file);
                                                            setCurrentMovie({ ...currentMovie, posterUrl: url });
                                                        }
                                                    }}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                                                />
                                                <div className="p-8 flex flex-col items-center justify-center min-h-[160px]">
                                                    {currentMovie.posterUrl ? (
                                                        <div className="flex items-center gap-6 w-full animate-fade-in text-white">
                                                            <div className="relative">
                                                                <img src={currentMovie.posterUrl} className="w-24 h-36 object-cover rounded-xl shadow-[0_0_30px_rgba(124,58,237,0.2)] border border-violet-500/20" alt="Preview" />
                                                                <div className="absolute -top-2 -right-2 w-6 h-6 bg-violet-600 rounded-full flex items-center justify-center shadow-lg">
                                                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                                                </div>
                                                            </div>
                                                            <div className="flex-1 space-y-2">
                                                                <p className="text-sm font-black uppercase tracking-widest text-violet-400">Poster Ready</p>
                                                                <p className="text-xs text-gray-500 font-medium">Click or drag another image to replace the current movie poster.</p>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="text-center space-y-4">
                                                            <div className="w-16 h-16 bg-violet-500/5 rounded-2xl flex items-center justify-center mx-auto border border-violet-500/10 group-hover/poster:scale-110 transition-transform duration-500">
                                                                <Film className="w-8 h-8 text-violet-500/40" />
                                                            </div>
                                                            <div>
                                                                <p className="text-white font-black text-sm uppercase tracking-widest mb-1">Upload Movie Poster</p>
                                                                <p className="text-gray-500 text-xs font-medium">Recommended: 2:3 Aspect Ratio (JPG, PNG)</p>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Genres</label>
                                            <input
                                                value={currentMovie.genre?.join(', ') || ''}
                                                onChange={e => setCurrentMovie({ ...currentMovie, genre: e.target.value.split(',').map(s => s.trim()) })}
                                                placeholder="Action, Drama"
                                                className="w-full bg-black/50 border border-gray-700 rounded p-2.5 text-sm focus:border-violet-500 outline-none"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-2 bg-black/30 p-3 rounded-lg border border-white/5">
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={currentMovie.isFdfsOpen || false}
                                                    onChange={e => setCurrentMovie({ ...currentMovie, isFdfsOpen: e.target.checked })}
                                                    className="w-4 h-4 accent-violet-600"
                                                />
                                                <label className="font-bold text-xs uppercase tracking-tight">Open FDFS Booking</label>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={currentMovie.fanClubOnly || false}
                                                    onChange={e => setCurrentMovie({ ...currentMovie, fanClubOnly: e.target.checked })}
                                                    className="w-4 h-4 accent-yellow-500"
                                                />
                                                <label className="font-bold text-xs uppercase tracking-tight text-yellow-500 flex items-center gap-1">
                                                    <Star className="w-3 h-3 fill-current" /> Fan Club Exclusive
                                                </label>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Description</label>
                                            <textarea
                                                value={currentMovie.description || ''}
                                                onChange={e => setCurrentMovie({ ...currentMovie, description: e.target.value })}
                                                className="w-full bg-black/50 border border-gray-700 rounded p-2.5 text-sm focus:border-violet-500 outline-none h-20 resize-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-white/5">
                                <button onClick={() => setIsEditing(false)} className="px-5 py-2.5 rounded-lg font-bold hover:bg-white/5 text-gray-400 text-sm">Cancel</button>
                                <button onClick={handleSave} className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-violet-900/20 text-sm">
                                    <Save className="w-4 h-4" /> Save
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 gap-4">
                    {movies.map(movie => (
                        <div key={movie._id} className="bg-gray-900 border border-gray-800 p-6 rounded-xl flex items-center justify-between group hover:border-violet-500/30 transition-all">
                            <div className="flex items-center gap-6">
                                {movie.posterUrl ? (
                                    <img src={movie.posterUrl} className="w-16 h-24 object-cover rounded shadow-lg" />
                                ) : (
                                    <div className="w-16 h-24 bg-gray-800 rounded shadow-lg flex items-center justify-center text-gray-700">
                                        <Film className="w-8 h-8" />
                                    </div>
                                )}
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className="text-xl font-bold">{movie.title}</h3>
                                        {(movie.isFdfsOpen || movie.fdfsStatus === 'booking_open') && <span className="bg-green-900/50 text-green-400 text-xs px-2 py-0.5 rounded border border-green-500/20 font-bold uppercase">Booking Open</span>}
                                    </div>
                                    <p className="text-gray-400 text-sm flex items-center gap-4">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(movie.releaseDate).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {movie.runtime} min</span>
                                        <span>{movie.genre?.join(', ')}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3 opacity-50 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => { setCurrentMovie({ ...movie, isFdfsOpen: movie.fdfsStatus === 'booking_open' }); setIsEditing(true); }} className="p-2 hover:bg-white/10 rounded-lg text-blue-400" title="Edit">
                                    <Edit className="w-5 h-5" />
                                </button>
                                <button onClick={() => handleDelete(movie._id)} className="p-2 hover:bg-white/10 rounded-lg text-red-500" title="Delete">
                                    <Trash className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
