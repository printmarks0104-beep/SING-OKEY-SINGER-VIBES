'use client';

import Image from 'next/image';
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, Radio, Sparkles } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

export function HeroStage() {
  const reduce = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 35 });

  return (
    <section
      id="home"
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-24 flex items-center overflow-hidden"
      style={{
        background:
          'radial-gradient(62% 55% at 16% 10%, rgba(99,40,216,0.36) 0%, transparent 65%), radial-gradient(50% 48% at 86% 16%, rgba(255,79,163,0.20) 0%, transparent 65%), #090714',
      }}
    >
      {!reduce && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(540px circle at ${spot.x}% ${spot.y}%, rgba(153,87,255,0.16), rgba(34,211,238,0.06) 42%, transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <p className="font-display text-sm sm:text-base font-semibold tracking-[0.24em] uppercase text-neonCyan mb-3">
            SING’OKEY
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.15rem] font-bold tracking-tight leading-[1.05] text-stage-gradient mb-6">
            YOUR STAGE.
            <br />
            YOUR MUSIC.
            <br />
            YOUR MOMENT.
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8">
            Turn every moment into a performance with SING’OKEY, your interactive karaoke experience.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
            <MagneticButton
              href="#download"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-2xl bg-gradient-to-r from-deepPurple via-electricViolet to-stagePink text-white font-semibold text-base shadow-xl shadow-deepPurple/45"
            >
              <Download className="w-5 h-5" />
              <span>Download SING’OKEY</span>
            </MagneticButton>
            <MagneticButton
              href="#features"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-[52px] rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-base"
            >
              <Sparkles className="w-5 h-5 text-neonCyan" />
              <span>Explore Features</span>
            </MagneticButton>
          </div>
        </motion.div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center group">
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-deepPurple/50 via-stagePink/30 to-neonCyan/35 blur-3xl opacity-70 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-[80%] h-[80%] rounded-full overflow-hidden border border-white/15 shadow-2xl shadow-deepPurple/50 bg-midnight">
              <Image
                src="/images/hero-mic.jpg"
                alt="3D studio condenser microphone illuminated by purple, cyan, and pink karaoke stage lights"
                fill
                priority
                sizes="(max-width: 768px) 300px, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 glass-panel px-4 py-2 rounded-full flex items-center gap-2 border border-neonCyan/25 whitespace-nowrap">
              <Radio className="w-4 h-4 text-neonCyan" />
              <span className="text-xs font-medium text-slate-200">Studio Stage Atmosphere</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
