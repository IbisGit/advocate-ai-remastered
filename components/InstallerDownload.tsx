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
    const release = releases.find(r => !r.draft && /^adv-ai-installer-[a-f0-9]{40}$/.test(r.tag_name) &&
      Object.values(filenames).every(name => r.assets.some(a => a.name === name &&
        a.browser_download_url === 'https://github.com/IbisGit/advocate-ai-remastered/releases/download/' + r.tag_name + '/' + name)));
    return Object.fromEntries((release?.assets ?? []).map(asset => [asset.name, asset.browser_download_url]));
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
