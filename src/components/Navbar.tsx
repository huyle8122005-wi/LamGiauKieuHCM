"use client";
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav className="fixed top-0 w-full z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-primary">
          Cụ Hồ <span className="text-accent italic">Làm Giàu</span>
        </Link>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6 font-sans text-sm uppercase tracking-widest font-medium text-foreground/80">
            <Link href="/" className="hover:text-accent transition-colors duration-300">Home</Link>
            <Link href="/episodes" className="hover:text-accent transition-colors duration-300">5 Tập</Link>
            <Link href="/lessons" className="hover:text-accent transition-colors duration-300">Bài học</Link>
          </div>
          
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 border border-border rounded-none hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            aria-label="Toggle theme"
          >
            {mounted ? (theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />) : <span className="w-[18px] h-[18px] block"></span>}
          </button>
        </div>
      </div>
    </nav>
  );
}
