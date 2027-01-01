'use client';
import {Scale, Monitor, Laptop, Smartphone} from 'lucide-react';
import {version} from '../package.json';
import InstallerDownload,{UpdateChecker} from './InstallerDownload';

const platforms=[{name:'Windows' as const,Icon:Monitor,detail:'Windows x64 · .exe guided setup'},{name:'macOS' as const,Icon:Laptop,detail:'Disk image · .dmg containing Installer.pkg'},{name:'Android' as const,Icon:Smartphone,detail:'ARM64 · .apk debug preview'}];
export default function AboutApp(){
 return <div style={{maxWidth:900,display:'grid',gap:16}}>
 <section className="panel settings-panel"><div className="setting-row"><div style={{display:'flex',alignItems:'center',gap:14}}><span className="brand-mark" aria-hidden="true"><Scale size={24}/></span><div><h2 style={{fontSize:20,margin:'0 0 6px'}}>Advocate AI India</h2><p>Version {version} · Preview</p></div></div><span className="tag">Legal Workbench</span></div>
 <div className="setting-row"><div><strong>What's new in v0.2.0</strong><p>Document drafting templates, reference-text review, date notes, research register, Word-compatible exports and a refreshed practice interface.</p></div></div>
 <div className="setting-row"><div><strong>Local model</strong><p>Optional model assistance. Installed preview packages bundle Qwen 2.5 and the runtime. WebGPU support is required; legal outputs must be independently verified.</p></div></div></section>
 <UpdateChecker/>
 <section className="panel settings-panel"><div className="setting-row"><div><h2>Installers for v{version}</h2><p>Each installer appears when its verified release is published. These are setup packages, not standalone app binaries.</p></div></div>{platforms.map(({name,Icon,detail})=><div className="setting-row" key={name}><div style={{display:'flex',alignItems:'center',gap:10}}><Icon size={20}/><div><strong>{name}</strong><p>{detail}</p></div></div><InstallerDownload platform={name} requireVersion={version}/></div>)}<div className="setting-row"><p>Unsigned Windows/macOS previews and debug-signed Android previews are for testing. Back up records before upgrades; native model inference remains hardware dependent.</p></div></section>
 </div>
}
