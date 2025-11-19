'use client';
import { motion } from 'framer-motion';
import { Zap, Users, DollarSign, Globe } from 'lucide-react';

const features = [
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        title: "Instant Generation",
        description: "Create hyper-realistic influencers in seconds. No complex prompting required."
    },
    {
        icon: <Users className="w-6 h-6 text-blue-400" />,
        title: "Consistent Persona",
        description: "Maintain face and style consistency across millions of generated images."
    },
    {
        icon: <DollarSign className="w-6 h-6 text-green-400" />,
        title: "Monetization Ready",
        description: "Full commercial rights to your creations. Build a brand and earn revenue."
    },
    {
        icon: <Globe className="w-6 h-6 text-purple-400" />,
        title: "Global Appeal",
        description: "Design influencers for any niche, culture, or demographic worldwide."
    }
];

export default function Features() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        Why Choose AI Influencers?
                    </motion.h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Scale your marketing and content production with digital personalities that never sleep.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-colors"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
