import { SITE_CONFIG, getGitHubReleasesUrl } from '../config/site';

export interface GitHubReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
  content_type?: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubReleaseAsset[];
}

export interface ReleasePayload {
  status: 'disabled' | 'verified' | 'prerelease_only' | 'fallback';
  releasesUrl: string;
  version?: string;
  publishedAt?: string | null;
  releaseNotes?: string | null;
  apk?: {
    name: string;
    size: number;
    downloadUrl: string;
  };
  message?: string;
}

export function isTrustedGitHubUrl(urlStr: string): boolean {
  try {
    const parsed = new URL(urlStr);
    return (
      parsed.protocol === 'https:' &&
      !parsed.username && !parsed.password && !parsed.port &&
      SITE_CONFIG.github.trustedDownloadHosts.some(
        (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
      )
    );
  } catch {
    return false;
  }
}

export function selectVerifiedCustomerApk(
  assets: GitHubReleaseAsset[] | undefined
): GitHubReleaseAsset | null {
  if (!Array.isArray(assets)) return null;

  const eligible = assets.filter((asset) => {
    if (!asset?.name?.toLowerCase().endsWith('.apk')) return false;
    if (SITE_CONFIG.github.excludedApkPatterns.some((rx) => rx.test(asset.name))) {
      return false;
    }
    if (!/customer/i.test(asset.name)) return false;
    if (!isTrustedGitHubUrl(asset.browser_download_url)) return false;
    const url = new URL(asset.browser_download_url);
    const pathPrefix = `/${SITE_CONFIG.github.owner}/${SITE_CONFIG.github.repo}/releases/download/`;
    return url.hostname === 'github.com' && url.pathname.toLowerCase().startsWith(pathPrefix.toLowerCase());
  });

  if (eligible.length === 0) return null;

  eligible.sort((a, b) => {
    const score = (name: string) =>
      SITE_CONFIG.github.preferredApkPatterns.reduce(
        (sum, rx, idx) => sum + (rx.test(name) ? 10 - idx : 0),
        0
      );
    return score(b.name) - score(a.name);
  });

  return eligible[0];
}

export async function fetchOfficialRelease(token?: string): Promise<ReleasePayload> {
  const releasesUrl = getGitHubReleasesUrl();

  if (!SITE_CONFIG.enableLiveReleases) {
    return {
      status: 'disabled',
      releasesUrl,
      message: 'Android APK is currently in active development.',
    };
  }

  const endpoint = `https://api.github.com/repos/${SITE_CONFIG.github.owner}/${SITE_CONFIG.github.repo}/releases?per_page=10`;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'SINGOKEY-Landing-Page',
  };

  // Optional server-side token — never exposed to the client bundle
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(endpoint, {
      headers,
    });

    if (!res.ok) {
      return {
        status: 'fallback',
        releasesUrl,
        message: 'Visit Official Releases on GitHub to view available Android builds.',
      };
    }

    const releases = (await res.json()) as GitHubRelease[];
    const published = Array.isArray(releases) ? releases.filter((r) => !r.draft) : [];
    const latestStable = published.find((r) => !r.prerelease);

    if (!latestStable) {
      if (published.some((r) => r.prerelease)) {
        return {
          status: 'prerelease_only',
          releasesUrl,
          message: 'Only prerelease builds exist right now. Visit Official Releases to inspect them.',
        };
      }
      return {
        status: 'fallback',
        releasesUrl,
        message: 'No published stable releases found yet.',
      };
    }

    const apk = selectVerifiedCustomerApk(latestStable.assets);
    if (!apk) {
      return {
        status: 'fallback',
        releasesUrl,
        version: latestStable.tag_name,
        message: 'No explicitly named public customer APK asset was found on the latest stable release.',
      };
    }

    return {
      status: 'verified',
      releasesUrl,
      version: latestStable.tag_name,
      publishedAt: latestStable.published_at,
      releaseNotes: latestStable.body,
      apk: {
        name: apk.name,
        size: apk.size,
        downloadUrl: apk.browser_download_url,
      },
    };
  } catch {
    return {
      status: 'fallback',
      releasesUrl,
      message: 'Could not reach GitHub Releases right now. Use the official Releases page instead.',
    };
  }
}
