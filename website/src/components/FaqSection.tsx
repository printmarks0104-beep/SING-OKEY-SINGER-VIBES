'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'What is SING’OKEY?',
    a: 'SING’OKEY is an interactive karaoke application built for Android phones, tablets, and big screens.',
  },
  {
    q: 'When will the official Android APK be available?',
    a: 'The Android APK is in active development. Once published on GitHub Releases, the Download section activates automatically.',
  },
  {
    q: 'Which devices are supported?',
    a: 'SING’OKEY is designed for Android phones, tablets, and living-room TV displays.',
  },
  {
    q: 'How do I get updates?',
    a: 'Whenever a new stable build is published, this landing page automatically displays the latest eligible customer Android APK.',
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-neonCyan mb-3">
            Questions &amp; Answers
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="glass-panel rounded-2xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-5 min-h-[56px] flex items-center justify-between gap-4 text-left font-display font-semibold text-white"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-neonCyan transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
