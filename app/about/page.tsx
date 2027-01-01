import Link from 'next/link';
import AboutApp from '../../components/AboutApp';
export default function AboutPage(){return <main style={{maxWidth:960,margin:'0 auto',padding:'30px 20px 60px'}}><div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24,gap:12}}><Link href="/">Advocate AI India</Link><Link href="/workspace?view=about">Open app</Link></div><h1 style={{marginBottom:20}}>About & updates</h1><AboutApp/></main>}
