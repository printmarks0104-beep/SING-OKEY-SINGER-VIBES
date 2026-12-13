'use client';

import { useEffect, useState } from 'react';
import { Download, Menu, MicVocal, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'features', label: 'Features' },
  { id: 'screenshots', label: 'Screenshots' },
  { id: 'download', label: 'Download' },
  { id: 'faq', label: 'FAQ' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-2xl' : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4"
      >
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-deepPurple via-electricViolet to-neonCyan p-[1.5px]">
            <span className="w-full h-full rounded-[10px] bg-midnight flex items-center justify-center">
              <MicVocal className="w-4 h-4 text-neonCyan group-hover:scale-110 transition-transform" />
            </span>
          </span>
          <span className="font-display font-bold tracking-tight text-lg sm:text-xl text-white">
            SING’<span className="text-neonCyan">OKEY</span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative py-1 transition-colors hover:text-white ${
                active === item.id ? 'text-white' : ''
              }`}
            >
              {item.label}
              {active === item.id && (
                <span className="absolute left-0 right-0 -bottom-1.5 h-0.5 rounded-full bg-gradient-to-r from-electricViolet to-neonCyan" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <MagneticButton
            href="#download"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-gradient-to-r from-deepPurple to-electricViolet hover:from-electricViolet hover:to-stagePink text-white text-sm font-semibold shadow-lg shadow-deepPurple/35"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </MagneticButton>
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/10 bg-white/5 text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-midnight/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-1">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 min-h-[44px] rounded-xl text-base font-medium text-slate-200 hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
