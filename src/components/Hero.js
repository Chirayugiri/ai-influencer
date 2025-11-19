
'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-10">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-primary-foreground/80 mx-auto lg:mx-0">
              <Sparkles className="w-4 h-4 text-accent" />
              <span>#1 AI Influencer Generator</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Create Viral <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent">AI Personalities</span>
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0">
              Generate hyper-realistic AI influencers that engage audiences and drive revenue. No modeling contracts, no scheduling conflicts.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href="/signup" className="group relative px-8 py-4 bg-primary hover:bg-primary/90 rounded-full font-semibold text-white transition-all hover:scale-105 flex items-center justify-center gap-2">
                Start Creating
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 rounded-full bg-white/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>

              <Link href="#demo" className="px-8 py-4 glass rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5" />
                Watch Demo
              </Link>
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex-1 w-full max-w-lg"
          >
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent rounded-2xl opacity-30 blur-xl animate-pulse" />

              <div className="glass-card p-2 rounded-2xl relative overflow-hidden animate-float">
                <img
                  src="/hero-image.png"
                  alt="AI Influencer Preview"
                  className="w-full h-auto rounded-xl shadow-2xl"
                />

                {/* Floating UI Elements */}
                <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center font-bold text-black">
                    AI
                  </div>
                  <div>
                    <div className="text-sm font-bold">Sarah J.</div>
                    <div className="text-xs text-gray-300">1.2M Followers • Fashion Model</div>
                  </div>
                  <div className="ml-auto text-green-400 text-sm font-bold">
                    +24% Growth
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

