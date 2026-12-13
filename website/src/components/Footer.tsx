import { MicVocal } from 'lucide-react';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#06040D] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-deepPurple via-electricViolet to-neonCyan p-[1.5px]">
            <span className="w-full h-full rounded-[6px] bg-midnight flex items-center justify-center">
              <MicVocal className="w-4 h-4 text-neonCyan" />
            </span>
          </span>
          <span className="font-display font-bold text-white">
            SING’<span className="text-neonCyan">OKEY</span>
          </span>
        </div>
        <p className="text-xs text-slate-500">
          &copy; {year} {SITE_CONFIG.appName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
