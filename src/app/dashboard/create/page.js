'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import CreditCounter from '@/components/CreditCounter';
import { useRouter } from 'next/navigation';
import { Wand2, ArrowLeft, Download } from 'lucide-react';
import Link from 'next/link';

export default function Create() {
    const { user, generateImage } = useAuth();
    const [prompt, setPrompt] = useState({
        name: '',
        gender: 'Female',
        style: 'Realistic',
        traits: ''
    });
    const [generating, setGenerating] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!user) return;
        if (user.credits <= 0) {
            setError('You have run out of credits for this month.');
            return;
        }

        setGenerating(true);
        setError('');
        setResult(null);

        try {
            const fullPrompt = `A ${prompt.style} portrait of a ${prompt.gender} named ${prompt.name}. ${prompt.traits}`;
            const res = await generateImage(fullPrompt);
            setResult(res.imageUrl);
        } catch (err) {
            setError(err.message);
        } finally {
            setGenerating(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#020617]">
            <header className="border-b border-white/10 glass sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="p-2 hover:bg-white/10 rounded-full transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <div className="font-bold text-xl">Create Influencer</div>
                    </div>
                    <CreditCounter />
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
                {/* Form Section */}
                <div className="w-full lg:w-1/3 space-y-6">
                    <div className="glass-card p-6 rounded-2xl space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                            <input
                                type="text"
                                value={prompt.name}
                                onChange={(e) => setPrompt({ ...prompt, name: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                placeholder="e.g. Aria"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Gender</label>
                            <select
                                value={prompt.gender}
                                onChange={(e) => setPrompt({ ...prompt, gender: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="Female">Female</option>
                                <option value="Male">Male</option>
                                <option value="Non-binary">Non-binary</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Style</label>
                            <select
                                value={prompt.style}
                                onChange={(e) => setPrompt({ ...prompt, style: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="Realistic">Photorealistic</option>
                                <option value="Anime">Anime</option>
                                <option value="Cyberpunk">Cyberpunk</option>
                                <option value="Oil Painting">Oil Painting</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Traits & Description</label>
                            <textarea
                                value={prompt.traits}
                                onChange={(e) => setPrompt({ ...prompt, traits: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary h-32 resize-none"
                                placeholder="Blue eyes, futuristic fashion, standing in neon city..."
                            />
                        </div>

                        {error && (
                            <div className="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleGenerate}
                            disabled={generating || !prompt.name}
                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {generating ? (
                                'Generating...'
                            ) : (
                                <>
                                    <Wand2 className="w-5 h-5" />
                                    Generate (1 Credit)
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="w-full lg:w-2/3">
                    <div className="glass-card rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden relative group">
                        {result ? (
                            <>
                                <img src={result} alt="Generated Influencer" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button className="px-6 py-3 bg-white text-black rounded-full font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                                        <Download className="w-5 h-5" />
                                        Download High-Res
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="text-center text-gray-500">
                                <div className="w-20 h-20 rounded-full bg-white/5 mx-auto mb-4 flex items-center justify-center animate-pulse">
                                    <Wand2 className="w-8 h-8 opacity-50" />
                                </div>
                                <p>Your masterpiece will appear here</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
