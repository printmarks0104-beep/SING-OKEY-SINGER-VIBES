import Image from 'next/image';

const SHOTS = [
  ['landscape-dark-keypad', 'Karaoke stage — dark theme'],
  ['landscape-light-keypad', 'Karaoke stage — light theme'],
  ['landscape-visual-guide', 'Visual pitch guide'],
  ['portrait-lyrics-settings', 'Lyrics settings'],
  ['portrait-media-player', 'Media player'],
  ['portrait-now-playing-light', 'Now playing'],
  ['portrait-queue', 'Song queue'],
  ['portrait-stage-dark', 'Portrait karaoke stage'],
  ['portrait-studio-dark', 'Audio studio — dark theme'],
  ['portrait-studio-light', 'Audio studio — light theme'],
];

export function Screenshots() {
  return (
    <section id="screenshots" className="py-20 sm:py-28 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-neonCyan mb-3">Actual app screenshots</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Your Stage, Your Style</h2>
          <p className="text-slate-300">Explore the Android app in portrait and landscape.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SHOTS.map(([file, title]) => (
            <figure key={file} className="glass-panel rounded-2xl p-3 min-w-0">
              <a href={`/screenshots/${file}.jpg`} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${title}`} className="block relative aspect-[4/3] overflow-hidden rounded-xl bg-midnight">
                <Image src={`/screenshots/${file}.jpg`} alt={title} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw" className="object-contain" />
              </a>
              <figcaption className="px-2 pt-3 pb-1 text-sm font-medium text-slate-200">{title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
