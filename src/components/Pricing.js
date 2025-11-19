'use client';
import { Check } from 'lucide-react';

export default function Pricing() {
    return (
        <section id="pricing" className="py-24 relative">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-gray-400">Start your journey with a one-time investment.</p>
                </div>

                <div className="max-w-md mx-auto">
                    <div className="glass-card rounded-3xl p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />

                        <div className="text-center mb-8">
                            <span className="text-sm uppercase tracking-wider text-primary font-semibold">Lifetime Access</span>
                            <div className="mt-4 flex items-baseline justify-center gap-1">
                                <span className="text-5xl font-bold">₹1,500</span>
                                <span className="text-gray-400">/ one-time</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">No hidden monthly fees</p>
                        </div>

                        <ul className="space-y-4 mb-8">
                            {[
                                'Create up to 20 AI Images/Month',
                                'Monthly Credit Auto-Reset',
                                'High-Resolution Downloads',
                                'Commercial Usage Rights',
                                'Priority Generation Queue',
                                'Premium Support'
                            ].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                        <Check className="w-4 h-4 text-primary" />
                                    </div>
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full py-4 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors">
                            Get Started Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
