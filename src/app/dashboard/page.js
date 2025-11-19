'use client';
import { useAuth } from '@/context/AuthContext';
import CreditCounter from '@/components/CreditCounter';
import Link from 'next/link';
import { Plus, Image as ImageIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function Dashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        } else if (!loading && user && !user.isPaid) {
            router.push('/payment');
        }
    }, [user, loading, router]);

    if (loading || !user) return null;

    return (
        <div className="min-h-screen bg-[#020617]">
            {/* Header */}
            <header className="border-b border-white/10 glass sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl">Dashboard</div>
                    <div className="flex items-center gap-4">
                        <CreditCounter />
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-sm">
                            {user.name[0].toUpperCase()}
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold">Your Influencers</h1>
                    <Link
                        href="/dashboard/create"
                        className="px-6 py-3 bg-primary hover:bg-primary/90 rounded-xl font-semibold flex items-center gap-2 transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        Create New
                    </Link>
                </div>

                {/* Empty State / Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Placeholder for "Recent Creations" - In a real app, we'd fetch these */}
                    <div className="glass-card rounded-2xl aspect-[3/4] flex flex-col items-center justify-center text-gray-500 border-dashed border-2 border-white/10 hover:border-primary/50 transition-colors cursor-pointer group">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <ImageIcon className="w-8 h-8 opacity-50" />
                        </div>
                        <p>No influencers created yet</p>
                        <Link href="/dashboard/create" className="text-primary text-sm mt-2 hover:underline">
                            Create your first one
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
