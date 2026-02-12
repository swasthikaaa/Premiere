"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, Check, Image as ImageIcon, Layout, Ticket, Users } from 'lucide-react';
import Link from 'next/link';

// Mock schema for where images are used across the site
const IMAGE_LOCATIONS = [
    { id: 'hero', name: 'Hero Banner', description: 'Main banner on home page', aspect: '16:9' },
    { id: 'movie_posters', name: 'Movie Posters', description: 'Dashboard movie grid', aspect: '2:3' },
    { id: 'fan_clubs', name: 'Fan Club Covers', description: 'Fan club listing cards', aspect: '16:9' },
    { id: 'theatres', name: 'Theatre Interiors', description: 'Booking page theatre previews', aspect: '4:3' }
];

export default function ImageManager() {
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem('userRole');
        if (role !== 'admin') {
            router.push('/');
        }
    }, []);

    const [selectedLocation, setSelectedLocation] = useState(IMAGE_LOCATIONS[0].id);
    const [uploadedImages, setUploadedImages] = useState<any[]>([]);
    const [dragActive, setDragActive] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchImages();
    }, [selectedLocation]);

    const fetchImages = async () => {
        try {
            const res = await fetch('/api/assets');
            const data = await res.json();
            if (Array.isArray(data)) {
                setUploadedImages(data.map(item => ({
                    id: item._id,
                    url: item.url,
                    location: item.location,
                    key: item.key
                })));
            }
        } catch (err) {
            console.error('Failed to fetch images:', err);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const files = Array.from(e.dataTransfer.files);
        if (files && files[0]) {
            await uploadFile(files[0]);
        }
    };

    const uploadFile = async (file: File) => {
        setLoading(true);
        try {
            const base64 = await fileToBase64(file);
            const res = await fetch('/api/assets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    key: `${selectedLocation}_${Date.now()}`,
                    url: base64,
                    location: selectedLocation
                })
            });
            if (res.ok) {
                fetchImages();
            }
        } catch (err) {
            console.error('Upload failed:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        // Since we don't have a delete route yet, we'll just skip for now or implement it
        // setUploadedImages(uploadedImages.filter(img => img.id !== id));
    };

    const handleSetActive = async (img: any) => {
        setLoading(true);
        try {
            await fetch('/api/assets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    key: `active_${selectedLocation}`,
                    url: img.url,
                    location: selectedLocation
                })
            });
            alert(`${IMAGE_LOCATIONS.find(l => l.id === selectedLocation)?.name} updated successfully!`);
        } catch (err) {
            console.error('Failed to set active:', err);
        } finally {
            setLoading(false);
        }
    };

    const currentImages = uploadedImages.filter(img => img.location === selectedLocation);

    return (
        <div className="min-h-screen bg-transparent p-10 font-sans selection:bg-violet-500 selection:text-white">
            <main className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-black mb-2 font-montserrat uppercase tracking-tight">Image Assets</h1>
                        <p className="text-gray-400">Manage visuals for {IMAGE_LOCATIONS.find(l => l.id === selectedLocation)?.name}</p>
                    </div>
                    {loading && <div className="animate-spin w-6 h-6 border-4 border-violet-500 border-t-transparent rounded-full"></div>}
                </header>

                <div className="grid grid-cols-12 gap-8">
                    {/* Location Selector */}
                    <div className="col-span-3 space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 block">Select Section</label>
                        {IMAGE_LOCATIONS.map(loc => (
                            <button
                                key={loc.id}
                                onClick={() => setSelectedLocation(loc.id)}
                                className={`w-full text-left p-4 rounded-xl border transition-all ${selectedLocation === loc.id
                                    ? 'bg-violet-600/10 border-violet-600/50 text-white shadow-lg shadow-violet-900/10'
                                    : 'bg-gray-900/50 border-white/5 text-gray-400 hover:bg-gray-800'
                                    }`}
                            >
                                <div className="font-bold mb-1">{loc.name}</div>
                                <div className="flex justify-between items-center text-xs opacity-70">
                                    <span>{loc.description}</span>
                                    <span className="bg-black/30 px-2 py-0.5 rounded border border-white/10">{loc.aspect}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Upload Area & Grid */}
                    <div className="col-span-9 space-y-8">
                        {/* Drag & Drop Zone */}
                        <div
                            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${dragActive
                                ? 'border-violet-500 bg-violet-600/10'
                                : 'border-gray-800 bg-gray-900/30 hover:border-violet-500/50 hover:bg-gray-900/50'
                                }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById('file-upload')?.click()}
                        >
                            <input
                                type="file"
                                id="file-upload"
                                className="hidden"
                                multiple
                                accept="image/*"
                                onChange={(e) => {
                                    const files = Array.from(e.target.files || []);
                                    if (files.length > 0) {
                                        files.forEach(file => uploadFile(file));
                                    }
                                }}
                            />
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-violet-600/20 text-violet-500 mb-4">
                                <Upload className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">Drag & Drop Images</h3>
                            <p className="text-gray-400 text-sm mb-6">or click to browse from your computer</p>
                            <button className="px-6 py-2 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors uppercase text-xs tracking-wider">
                                {loading ? 'Uploading...' : 'Browse Files'}
                            </button>
                        </div>

                        {/* Gallery Grid */}
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    Active Images
                                    <span className="px-2 py-0.5 bg-gray-800 rounded-full text-xs text-gray-400">{currentImages.length}</span>
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                                {currentImages.map((img: any) => (
                                    <div key={img.id} className="group relative aspect-video bg-gray-900 rounded-xl overflow-hidden border border-white/10 hover:border-violet-500/50 transition-all shadow-lg hover:shadow-violet-900/20">
                                        <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                                        {/* Overlay Actions */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                            <button
                                                className="p-3 bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white rounded-full border border-red-500/30 transition-all transform hover:scale-110"
                                                onClick={(e) => { e.stopPropagation(); handleDelete(img.id); }}
                                                title="Delete"
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                            <button
                                                className="p-3 bg-green-500/10 hover:bg-green-600 text-green-500 hover:text-white rounded-full border border-green-500/30 transition-all transform hover:scale-110"
                                                title="Set Active"
                                                onClick={(e) => { e.stopPropagation(); handleSetActive(img); }}
                                            >
                                                <Check className="w-5 h-5" />
                                            </button>
                                        </div>
                                        {img.key?.startsWith('active_') && (
                                            <div className="absolute top-2 left-2 bg-green-600 text-[8px] font-black uppercase px-2 py-0.5 rounded shadow-lg">Active</div>
                                        )}
                                    </div>
                                ))}
                                {currentImages.length === 0 && (
                                    <div className="col-span-full py-12 text-center text-gray-500 border border-dashed border-gray-800 rounded-xl">
                                        No images uploaded for this section yet.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
