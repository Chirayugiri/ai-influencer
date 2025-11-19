'use client';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ShieldCheck, CreditCard, Lock } from 'lucide-react';

export default function Payment() {
    const { user, pay } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user && user.isPaid) {
            router.push('/dashboard');
        }
    }, [user, router]);

    const handlePayment = async () => {
        setLoading(true);
        await pay();
        // pay() handles redirect on success
        setLoading(false);
    };

    if (!user) return null; // Or loading spinner

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#020617]">
            <div className="glass-card w-full max-w-2xl p-8 rounded-3xl flex flex-col md:flex-row gap-8">

                {/* Order Summary */}
                <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/10">
                            <div>
                                <h3 className="font-semibold">Lifetime Access</h3>
                                <p className="text-sm text-gray-400">AI Influencer Creator</p>
                            </div>
                            <span className="font-bold text-xl">₹1,500</span>
                        </div>

                        <div className="space-y-2 text-sm text-gray-400 px-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹1,500</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Tax</span>
                                <span>₹0</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-white/10 text-white font-bold text-lg">
                                <span>Total</span>
                                <span>₹1,500</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center gap-2 text-xs text-gray-500">
                        <ShieldCheck className="w-4 h-4 text-green-500" />
                        <span>Secure 256-bit SSL Encrypted payment</span>
                    </div>
                </div>

                {/* Payment Method (Mock) */}
                <div className="flex-1 border-l border-white/10 pl-0 md:pl-8 pt-8 md:pt-0 border-t md:border-t-0">
                    <h2 className="text-2xl font-bold mb-6">Payment Details</h2>

                    <div className="space-y-4 mb-8">
                        <div className="p-4 border border-primary/50 bg-primary/10 rounded-xl flex items-center gap-3 cursor-pointer">
                            <CreditCard className="w-5 h-5 text-primary" />
                            <span className="font-medium">Credit / Debit Card</span>
                        </div>
                        <div className="p-4 border border-white/10 bg-white/5 rounded-xl flex items-center gap-3 opacity-50 cursor-not-allowed">
                            <span className="font-medium">UPI / Netbanking</span>
                        </div>
                    </div>

                    <button
                        onClick={handlePayment}
                        disabled={loading}
                        className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            'Processing...'
                        ) : (
                            <>
                                <Lock className="w-4 h-4" />
                                Pay ₹1,500
                            </>
                        )}
                    </button>

                    <p className="text-xs text-center text-gray-500 mt-4">
                        By clicking pay, you agree to our Terms of Service.
                    </p>
                </div>
            </div>
        </div>
    );
}
