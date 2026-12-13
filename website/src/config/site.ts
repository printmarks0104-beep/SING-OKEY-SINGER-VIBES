export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  accentClass: string;
  bgClass: string;
  enabled: boolean;
}

export const SITE_CONFIG = {
  appName: 'SING’OKEY',
  tagline: 'Your Stage. Your Music. Your Moment.',
  description:
    'Turn every moment into a performance with SING’OKEY, your interactive karaoke experience.',
  siteUrl: 'https://singokey.pages.dev',
  // Flip to true (or set NEXT_PUBLIC_ENABLE_LIVE_RELEASES=true) once your APK is published on GitHub Releases
  enableLiveReleases: true,
  github: {
    owner: 'printmarks0104-beep',
    repo: 'SING-OKEY-SINGER-VIBES',
    trustedDownloadHosts: ['github.com', 'objects.githubusercontent.com'],
    excludedApkPatterns: [
      /debug/i,
      /dev/i,
      /internal/i,
      /unsigned/i,
      /admin/i,
      /test/i,
      /staging/i,
      /private/i,
    ],
    preferredApkPatterns: [/singokey/i, /karaokey/i, /release/i, /arm64/i, /universal/i],
  },
  features: [
    {
      id: 'playback',
      icon: 'mic-vocal',
      title: 'Karaoke Playback',
      description: 'Smooth backing track playback tuned for responsive singing sessions.',
      accentClass: 'text-neonCyan',
      bgClass: 'bg-neonCyan/10',
      enabled: true,
    },
    {
      id: 'lyrics',
      icon: 'align-left',
      title: 'Synchronized Lyrics',
      description: 'Clear, high-contrast timed lyrics designed for effortless stage reading.',
      accentClass: 'text-electricViolet',
      bgClass: 'bg-electricViolet/15',
      enabled: true,
    },
    {
      id: 'visualizer',
      icon: 'audio-waveform',
      title: 'Music Visualizer',
      description: 'Dynamic audio-reactive visuals that bring energy to every chorus.',
      accentClass: 'text-stagePink',
      bgClass: 'bg-stagePink/15',
      enabled: true,
    },
    {
      id: 'challenge',
      icon: 'award',
      title: 'Singing Challenge & Score',
      description: 'Interactive singing sessions with progress and performance scoring.',
      accentClass: 'text-premiumGold',
      bgClass: 'bg-premiumGold/15',
      enabled: true,
    },
    {
      id: 'songbook',
      icon: 'list-music',
      title: 'Songbook & Queue',
      description: 'Fast song browsing, half-keypad entry, and seamless performance queuing.',
      accentClass: 'text-neonCyan',
      bgClass: 'bg-neonCyan/10',
      enabled: true,
    },
    {
      id: 'backgrounds',
      icon: 'sparkles',
      title: 'Stage Backgrounds',
      description: 'Customizable stage themes to match chill acoustic nights or full parties.',
      accentClass: 'text-electricViolet',
      bgClass: 'bg-electricViolet/15',
      enabled: true,
    },
    {
      id: 'tv',
      icon: 'tv',
      title: 'TV Display Experience',
      description: 'Big-screen friendly layout built for living rooms and group gatherings.',
      accentClass: 'text-stagePink',
      bgClass: 'bg-stagePink/15',
      enabled: true,
    },
    {
      id: 'audio',
      icon: 'sliders-horizontal',
      title: 'Audio Controls',
      description: 'Fine-tune playback and stage audio controls without leaving the song.',
      accentClass: 'text-premiumGold',
      bgClass: 'bg-premiumGold/15',
      enabled: true,
    },
  ] as FeatureItem[],
};

export function getGitHubRepoUrl() {
  return `https://github.com/${SITE_CONFIG.github.owner}/${SITE_CONFIG.github.repo}`;
}

export function getGitHubReleasesUrl() {
  return `${getGitHubRepoUrl()}/releases`;
}
