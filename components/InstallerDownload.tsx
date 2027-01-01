'use client';
import {useEffect,useState} from 'react';
import {Download} from 'lucide-react';
import {version as currentVersion} from '../package.json';

type Asset={name:string;browser_download_url:string};
type Release={draft:boolean;tag_name:string;assets:Asset[]};
type Platform='Windows'|'macOS'|'Android';
type PackageInfo={url:string;version:string|null;releaseUrl:string};
const filenames:Record<Platform,string>={Windows:'Adv-AI-Installer.exe',macOS:'Adv-AI-Installer.dmg',Android:'Adv-AI-Installer.apk'};
const platforms:Platform[]=['Windows','macOS','Android'];
const repo='IbisGit/advocate-ai-remastered';
const api='https://api.github.com/repos/'+repo;
const releaseBase='https://github.com/'+repo+'/releases/';
const semver=/^\d+\.\d+\.\d+$/;
function compareVersions(a:string,b:string){const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]-y[i]}return 0}
async function versionAtCommit(sha:string):Promise<string|null>{try{const res=await fetch(api+'/contents/package.json?ref='+sha,{headers:{Accept:'application/vnd.github.raw+json'}});if(!res.ok)return null;const pkg=await res.json();return typeof pkg.version==='string'&&semver.test(pkg.version)?pkg.version:null}catch{return null}}
let releaseRequest:Promise<Partial<Record<Platform,PackageInfo>>>|undefined;
export function fetchPackages(refresh=false){
 if(refresh)releaseRequest=undefined;
 if(!releaseRequest)releaseRequest=fetch(api+'/releases?per_page=20',{headers:{Accept:'application/vnd.github+json'},cache:'no-store'}).then(async response=>{
  if(!response.ok)throw Error('Installer availability could not be checked.');
  const releases:Release[]=await response.json();
  const found:Partial<Record<Platform,{url:string;sha:string;releaseUrl:string}>>={};
  for(const platform of platforms){
   const name=filenames[platform];
   for(const release of releases){
    const match=/^adv-ai-installer-([a-f0-9]{40})(?:-(windows|macos|android))?$/.exec(release.tag_name);
    if(release.draft||!match||(match[2]&&match[2]!==platform.toLowerCase()))continue;
    const expected=releaseBase+'download/'+release.tag_name+'/'+name;
    const checksum=releaseBase+'download/'+release.tag_name+'/SHA256SUMS.txt';
    if(release.assets.some(a=>a.name===name&&a.browser_download_url===expected)&&release.assets.some(a=>a.name==='SHA256SUMS.txt'&&a.browser_download_url===checksum)){
     found[platform]={url:expected,sha:match[1],releaseUrl:releaseBase+'tag/'+release.tag_name};break;
    }
   }
  }
  const versions=new Map<string,Promise<string|null>>();
  const result:Partial<Record<Platform,PackageInfo>>={};
  await Promise.all(platforms.map(async platform=>{const p=found[platform];if(!p)return;if(!versions.has(p.sha))versions.set(p.sha,versionAtCommit(p.sha));result[platform]={url:p.url,releaseUrl:p.releaseUrl,version:await versions.get(p.sha)!}}));
  return result;
 }).catch(()=>{releaseRequest=undefined;throw Error('Installer availability could not be checked.')});
 return releaseRequest;
}
export default function InstallerDownload({platform,url,requireVersion}:{platform:Platform;url?:string;requireVersion?:string}){
 const [pkg,setPkg]=useState<PackageInfo|undefined>(),[loading,setLoading]=useState(!url);
 useEffect(()=>{if(url)return;let alive=true;fetchPackages().then(packages=>{if(alive)setPkg(packages[platform])}).catch(()=>{if(alive)setPkg(undefined)}).finally(()=>{if(alive)setLoading(false)});return()=>{alive=false}},[platform,url]);
 const download=requireVersion?(pkg?.version===requireVersion?pkg.url:undefined):(url||pkg?.url);
 return download?<a className="platform-button" href={download}><Download size={16}/> Adv AI Installer{!url&&pkg?.version?' v'+pkg.version:''}</a>:<span className="platform-unavailable" role="status">{loading?'Checking installer availability…':requireVersion?'v'+requireVersion+' installer pending':'Installer not available yet'}</span>
}
export function UpdateChecker(){
 const [packages,setPackages]=useState<Partial<Record<Platform,PackageInfo>>>({}),[state,setState]=useState<'idle'|'checking'|'done'|'error'>('idle');
 async function check(){setState('checking');try{setPackages(await fetchPackages(true));setState('done')}catch{setState('error')}}
 return <section className="panel settings-panel" aria-label="Software updates"><div className="setting-row"><div><strong>Software updates</strong><p>Current application version: {currentVersion} · Preview channel</p><p>Check the official installer releases. Updates require a manual install; back up your local workspace first.</p></div><button className="secondary" disabled={state==='checking'} onClick={check}>{state==='checking'?'Checking…':'Check for updates'}</button></div>{state==='error'&&<div className="setting-row" role="alert">Could not check releases. Try again when online.</div>}{state==='done'&&platforms.map(platform=>{const p=packages[platform];const newer=p?.version&&compareVersions(p.version,currentVersion)>0;return <div className="setting-row" key={platform}><div><strong>{platform}</strong><p>{!p?'No verified installer available':!p.version?'Installer available; version could not be verified':newer?'Update available: v'+p.version:'Latest published installer: v'+p.version+(p.version===currentVersion?' (current version)':' (older version)')}</p></div>{p&&newer?<a className="secondary" href={p.releaseUrl} target="_blank" rel="noreferrer">Review update</a>:p?<a className="secondary" href={p.releaseUrl} target="_blank" rel="noreferrer">Release details</a>:null}</div>})}<div className="setting-row"><p>Windows/macOS packages are unsigned previews and Android packages use debug signing. There is no automatic background installation. Review checksums and release notes before installing.</p></div></section>
}
