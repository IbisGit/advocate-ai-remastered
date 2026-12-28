'use client';
import { useEffect, useState } from 'react';

type LocalAccount = { username: string; salt: number[]; verifier: number[]; iterations: number };
const KEY = 'advocate-local-accounts-v1';
const SESSION = 'advocate-local-session-v1';
const ITERATIONS = 310000;
function readAccounts(): LocalAccount[] {
  const parsed: unknown = JSON.parse(localStorage.getItem(KEY) || '[]');
  if (!Array.isArray(parsed)) throw new Error('Account storage could not be read.');
  return parsed as LocalAccount[];
}
async function derive(password: string, salt: Uint8Array, iterations: number) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(salt), iterations }, key, 256));
}
function equal(a: Uint8Array, b: number[]) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}
export default function Account({ initialMode = 'login' }: { initialMode?: 'login' | 'signup' }) {
  const [username,setUsername]=useState(''), [password,setPassword]=useState(''), [mode,setMode]=useState<'login'|'signup'>(initialMode), [user,setUser]=useState(''), [message,setMessage]=useState(''), [busy,setBusy]=useState(false), [show,setShow]=useState(false);
  useEffect(()=>{setUser(sessionStorage.getItem(SESSION)||'')},[]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMessage('');
    const name=username.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,32}$/.test(name)) { setMessage('Use 3–32 letters, numbers or underscores.'); return; }
    if (!crypto.subtle) { setMessage('This browser cannot create a local account. Use a secure connection and a supported browser.'); return; }
    setBusy(true);
    try {
      const accounts=readAccounts();
      const account=accounts.find(a=>a.username===name);
      if (mode==='signup') {
        if (password.length<12) throw new Error('Choose a password with at least 12 characters.');
        if (account) throw new Error('That username already exists on this browser.');
        const salt=crypto.getRandomValues(new Uint8Array(16));
        const verifier=await derive(password,salt,ITERATIONS);
        accounts.push({username:name,salt:Array.from(salt),verifier:Array.from(verifier),iterations:ITERATIONS});
        localStorage.setItem(KEY,JSON.stringify(accounts));
      } else {
        if (!account || !(await derive(password,new Uint8Array(account.salt),account.iterations).then(result=>equal(result,account.verifier)))) throw new Error('Username or password is incorrect.');
      }
      sessionStorage.setItem(SESSION,name); setUser(name); setPassword(''); setMessage('');
    } catch(error) { setMessage(error instanceof Error ? error.message : 'Unable to access the local account.'); }
    finally { setBusy(false); }
  }
  if (user) return <div className="account-box"><h2>Local account</h2><p>Signed in as <strong>{user}</strong> on this browser. This account does not sync or encrypt workspace records, and all local accounts share this browser’s workspace.</p><button className="secondary" onClick={()=>{sessionStorage.removeItem(SESSION);setUser('');setMode('login');setMessage('Signed out.')}}>Sign out</button></div>;
  return <form className="account-box" onSubmit={submit}><h2>{mode==='signup'?'Create a local account':'Sign in on this device'}</h2><p>Username and password stay on this browser. There is no password recovery; clearing browser data deletes the account. This sign-in does not encrypt or restrict access to workspace records.</p><label>Username<input required autoComplete="username" minLength={3} maxLength={32} pattern="[A-Za-z0-9_]{3,32}" value={username} onChange={e=>setUsername(e.target.value)} /></label><label>Password<div className="password-field"><input required minLength={mode==='signup'?12:1} type={show?'text':'password'} autoComplete={mode==='login'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)} /><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></div></label><button className="primary" disabled={busy}>{busy?'Please wait…':mode==='signup'?'Create local account':'Sign in'}</button>{message&&<p role="status">{message}</p>}<div className="auth-links"><button type="button" onClick={()=>{setMode(mode==='login'?'signup':'login');setPassword('');setMessage('')}}>{mode==='login'?'Create a local account':'Already have an account? Sign in'}</button></div></form>;
}
