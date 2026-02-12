"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash, Edit, Save, X, Star, User } from 'lucide-react';
import Link from 'next/link';

interface Actor {
    id: string;
    name: string;
    photoUrl: string;
    bio: string;
    fanClubName?: string;
    upcomingMovies: string[];
}

const INITIAL_ACTORS: Actor[] = [];

export default function AdminActors() {
    const router = useRouter();
    const [actors, setActors] = useState<Actor[]>(INITIAL_ACTORS);
    const [isEditing, setIsEditing] = useState(false);

    const emptyActor = {
        name: '',
        bio: '',
        photoUrl: '',
        fanClubName: '',
        upcomingMovies: []
    };

    const [currentActor, setCurrentActor] = useState<Partial<Actor>>(emptyActor);

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'admin') {
            router.push('/');
        }
    }, []);

    const handleSave = () => {
        if (currentActor.id) {
            setActors(prev => prev.map(a => a.id === currentActor.id ? { ...a, ...currentActor } as Actor : a));
        } else {
            const newActor = { ...currentActor, id: Date.now().toString() } as Actor;
            setActors([...actors, newActor]);
        }
        setIsEditing(false);
        setCurrentActor(emptyActor);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this actor?')) {
            setActors(actors.filter(a => a.id !== id));
        }
    };

    return (
        <div className="min-h-screen bg-transparent p-10 font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black mb-2 font-montserrat uppercase tracking-tight flex items-center gap-3">
                            <Star className="w-8 h-8 text-yellow-500" />
                            Manage Actors
                        </h1>
                        <p className="text-gray-400">Maintain profiles of stars and link them to fan clubs.</p>
                    </div>
                    <button
                        onClick={() => { setCurrentActor(emptyActor); setIsEditing(true); }}
                        className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg font-bold flex items-center gap-2 shadow-lg shadow-yellow-900/20"
                    >
                        <Plus className="w-5 h-5" /> Add Actor
                    </button>
                </div>

                {isEditing && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-2xl border border-gray-800 shadow-2xl relative">
                            <button onClick={() => setIsEditing(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                                <X className="w-6 h-6" />
                            </button>
                            <h2 className="text-2xl font-bold mb-6">{currentActor.id ? 'Edit Actor' : 'Add New Actor'}</h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Actor Name</label>
                                        <input
                                            value={currentActor.name || ''}
                                            onChange={e => setCurrentActor({ ...currentActor, name: e.target.value })}
                                            className="w-full bg-black/50 border border-gray-700 rounded p-3 focus:border-yellow-500 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Actor Photo</label>
                                        <div className="relative group/photo">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={e => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        const url = URL.createObjectURL(file);
                                                        setCurrentActor({ ...currentActor, photoUrl: url });
                                                    }
                                                }}
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                            />
                                            <div className={`w-full aspect-square border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all ${currentActor.photoUrl ? 'border-yellow-500/50 bg-yellow-500/5' : 'border-gray-700 bg-black/50 group-hover/photo:border-yellow-500/30'}`}>
                                                {currentActor.photoUrl ? (
                                                    <div className="relative w-full h-full p-2">
                                                        <img src={currentActor.photoUrl} className="w-full h-full object-cover rounded-xl shadow-2xl" alt="Preview" />
                                                        <div className="absolute inset-2 bg-black/40 opacity-0 group-hover/photo:opacity-100 flex items-center justify-center rounded-xl transition-opacity">
                                                            <p className="text-white font-bold text-xs uppercase tracking-widest">Change Photo</p>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <User className="w-12 h-12 text-gray-600 mb-2" />
                                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-center">Upload <br />Actor Profile</p>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Fan Club Name</label>
                                        <input
                                            value={currentActor.fanClubName || ''}
                                            onChange={e => setCurrentActor({ ...currentActor, fanClubName: e.target.value })}
                                            className="w-full bg-black/50 border border-gray-700 rounded p-3 focus:border-yellow-500 outline-none"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Bio</label>
                                        <textarea
                                            value={currentActor.bio || ''}
                                            onChange={e => setCurrentActor({ ...currentActor, bio: e.target.value })}
                                            className="w-full bg-black/50 border border-gray-700 rounded p-3 focus:border-yellow-500 outline-none h-32"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Upcoming Movies (comma separated)</label>
                                        <input
                                            value={currentActor.upcomingMovies?.join(', ') || ''}
                                            onChange={e => setCurrentActor({ ...currentActor, upcomingMovies: e.target.value.split(',').map(s => s.trim()) })}
                                            className="w-full bg-black/50 border border-gray-700 rounded p-3 focus:border-yellow-500 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 flex justify-end gap-4">
                                <button onClick={() => setIsEditing(false)} className="px-6 py-3 rounded-lg font-bold hover:bg-white/10 text-gray-300">Cancel</button>
                                <button onClick={handleSave} className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg font-bold flex items-center gap-2">
                                    <Save className="w-4 h-4" /> Save Actor
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {actors.map(actor => (
                        <div key={actor.id} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden group hover:border-yellow-500/30 transition-all shadow-lg hover:shadow-yellow-900/10">
                            <div className="aspect-square overflow-hidden relative">
                                {actor.photoUrl ? (
                                    <img src={actor.photoUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-700">
                                        <User className="w-20 h-20" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{actor.name}</h3>
                                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{actor.bio}</p>
                                {actor.fanClubName && (
                                    <div className="flex items-center gap-2 text-xs text-yellow-500 mb-3">
                                        <User className="w-3 h-3" />
                                        {actor.fanClubName}
                                    </div>
                                )}
                                <div className="flex gap-2 pt-4 border-t border-gray-800">
                                    <button onClick={() => { setCurrentActor(actor); setIsEditing(true); }} className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-bold transition-colors">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(actor.id)} className="px-4 py-2 bg-red-900/20 hover:bg-red-900/30 text-red-500 rounded-lg transition-colors">
                                        <Trash className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
