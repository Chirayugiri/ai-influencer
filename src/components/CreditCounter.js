'use client';
import { useAuth } from '@/context/AuthContext';
import { Zap } from 'lucide-react';

export default function CreditCounter() {
    const { user } = useAuth();

    if (!user) return null;

    const percentage = (user.credits / 20) * 100;

    return (
        <div className="glass px-4 py-2 rounded-full flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-medium">
                <Zap className={`w-4 h-4 ${user.credits > 0 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-500'}`} />
                <span>{user.credits} / 20 Credits</span>
            </div>
            <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
