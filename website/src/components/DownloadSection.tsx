'use client';

import { useEffect, useState } from 'react';
import { Download, ExternalLink, Smartphone, Sparkles } from 'lucide-react';
import type { ReleasePayload } from '@/lib/github-releases';
import { SITE_CONFIG, getGitHubReleasesUrl } from '@/config/site';

export function DownloadSection() {
  const [release, setRelease] = useState<ReleasePayload | null>(null);

  useEffect(() => {
    if (!SITE_CONFIG.enableLiveReleases) {
      setRelease({ status: 'disabled', releasesUrl: getGitHubReleasesUrl() });
      return;
    }
    fetch('/api/releases')
      .then((r) => r.json())
      .then((data: ReleasePayload) => setRelease(data))
      .catch(() =>
        setRelease({
          status: 'fallback',
          releasesUrl: getGitHubReleasesUrl(),
          message: 'Visit the official GitHub Releases page for verified Android downloads.',
        })
      );
  }, []);

  return (
    <section id="download" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-10 lg:p-12 border border-electricViolet/30">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-premiumGold/15 border border-premiumGold/35 text-xs font-semibold text-premiumGold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {release?.status === 'verified' ? 'Official Stable Release' : 'Android APK In Active Development'}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-3">
              READY TO TAKE THE STAGE?
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              Your karaoke experience starts here.
            </p>
          </div>

          <div className="rounded-2xl bg-midnight/85 border border-white/10 p-6 sm:p-8 mb-8">
            {release?.status === 'verified' && release.apk ? (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    Version {release.version}
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    {release.apk.name} ({(release.apk.size / (1024 * 1024)).toFixed(1)} MB)
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={release.apk.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-deepPurple via-electricViolet to-stagePink text-white font-semibold text-sm"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Android APK</span>
                  </a>
                  <a
                    href={release.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 min-h-[48px] rounded-xl bg-white/5 border border-white/15 text-slate-200 text-sm"
                  >
                    <span>View All Releases</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <p className="font-display text-xl font-bold text-white">
                    Official Android APK Coming Soon
                  </p>
                  <p className="text-sm text-slate-300 mt-1">
                    {release?.message ||
                      'Check the official releases page for available Android builds.'}
                  </p>
                </div>
                <a
                  href={getGitHubReleasesUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-gradient-to-r from-deepPurple via-electricViolet to-stagePink text-white font-semibold text-sm shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>View Official Releases</span>
                </a>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 pt-7">
            <h3 className="font-display text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-neonCyan" />
              How to Install the Android APK
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
              {[
                ['STEP 1', 'Download Official APK', 'Tap the official release link on your Android device.'],
                ['STEP 2', 'Open the Package', 'Find the APK in your browser downloads or Files app.'],
                ['STEP 3', 'Allow This Source', 'Enable Install unknown apps if prompted by Android.'],
                ['STEP 4', 'Take the Stage', 'Install and launch SING’OKEY to start singing.'],
              ].map(([step, title, desc]) => (
                <div key={step} className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                  <span className="text-xs font-bold text-neonCyan block mb-1">{step}</span>
                  <p className="text-slate-200 font-medium mb-1">{title}</p>
                  <p className="text-xs text-slate-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
