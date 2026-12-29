'use client';
import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type Asset = { name: string; browser_download_url: string };
type Release = { draft: boolean; tag_name: string; assets: Asset[] };
type Platform = 'Windows' | 'macOS' | 'Android';
const filenames: Record<Platform,string> = {
  Windows: 'Adv-AI-Installer.exe',
  macOS: 'Adv-AI-Installer.dmg',
  Android: 'Adv-AI-Installer.apk',
};
let releaseRequest: Promise<Record<string,string>> | undefined;
function fetchPackages() {
  if (!releaseRequest) releaseRequest = fetch('https://api.github.com/repos/IbisGit/advocate-ai-remastered/releases?per_page=20', {
    headers: { Accept: 'application/vnd.github+json' },
  }).then(async response => {
    if (!response.ok) throw new Error('Installer availability could not be checked.');
    const releases: Release[] = await response.json();
    // Find a separately verified public package for each platform. Older complete
    // releases still work; a delayed Mac build cannot hide Android or Windows.
    const packages: Record<string,string> = {};
    const platforms = { [filenames.Windows]: 'windows', [filenames.macOS]: 'macos', [filenames.Android]: 'android' };
    for (const [name, platform] of Object.entries(platforms)) {
      for (const release of releases) {
        const match = /^adv-ai-installer-[a-f0-9]{40}(?:-(windows|macos|android))?$/.exec(release.tag_name);
        if (release.draft || !match || (match[1] && match[1] !== platform)) continue;
        const expected = 'https://github.com/IbisGit/advocate-ai-remastered/releases/download/' + release.tag_name + '/' + name;
        if (release.assets.some(asset => asset.name === name && asset.browser_download_url === expected)) {
          packages[name] = expected;
          break;
        }
      }
    }
    return packages;
  }).catch(() => { releaseRequest = undefined; throw new Error('Installer availability could not be checked.'); });
  return releaseRequest;
}
export default function InstallerDownload({ platform, url }: { platform: Platform; url?: string }) {
  const [download, setDownload] = useState(url);
  const [loading, setLoading] = useState(!url);
  useEffect(() => {
    if (url) return;
    let alive = true;
    fetchPackages().then(packages => { if (alive) setDownload(packages[filenames[platform]]); })
      .catch(() => { if (alive) setDownload(undefined); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [platform, url]);
  return download ? <a className="platform-button" href={download}><Download size={16}/> Adv AI Installer</a> :
    <span className="platform-unavailable" role="status">{loading ? 'Checking installer availability…' : 'Installer not available yet'}</span>;
}
