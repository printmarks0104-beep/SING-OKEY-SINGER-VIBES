'use client';

import {
  AlignLeft,
  AudioWaveform,
  Award,
  ListMusic,
  MicVocal,
  SlidersHorizontal,
  Sparkles,
  Tv,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'mic-vocal': MicVocal,
  'align-left': AlignLeft,
  'audio-waveform': AudioWaveform,
  award: Award,
  'list-music': ListMusic,
  sparkles: Sparkles,
  tv: Tv,
  'sliders-horizontal': SlidersHorizontal,
};

export function FeaturesGrid() {
  const visibleFeatures = SITE_CONFIG.features.filter((f) => f.enabled);

  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-neonCyan mb-3">
            Platform Features
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
            Built for Every Voice and Every Screen
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            A responsive, Flutter-inspired karaoke interface crafted for pocket phones, tablets, and living-room TVs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleFeatures.map((feature) => {
            const Icon = ICON_MAP[feature.icon] || Sparkles;
            return (
              <article
                key={feature.id}
                className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electricViolet/40 hover:shadow-xl hover:shadow-deepPurple/25"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${feature.bgClass} border border-white/10 flex items-center justify-center mb-5`}
                >
                  <Icon className={`w-6 h-6 ${feature.accentClass}`} />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
