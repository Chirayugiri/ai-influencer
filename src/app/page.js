import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617]">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight">
            AI<span className="text-primary">Influencer</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">
              Login
            </Link>
            <Link href="/signup" className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-sm font-medium transition-colors">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <Features />
      <Pricing />

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 mt-20">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2024 AI Influencer Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
