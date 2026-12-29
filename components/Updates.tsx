'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { Update } from '@tauri-apps/plugin-updater';
import { updateDeadline } from '../lib/update-schedule.mjs';

type State={message:string;version:string|null;deadline:number|null;now:number;checkNow:()=>void};
const UpdatesContext=createContext<State>({message:'Checking update availability…',version:null,deadline:null,now:0,checkNow:()=>{}});
const KEY='advocate-scheduled-update-v1';
export function UpdatesProvider({children}:{children:React.ReactNode}){
 const [message,setMessage]=useState('Checking update availability…'),[version,setVersion]=useState<string|null>(null),[deadline,setDeadline]=useState<number|null>(null),[now,setNow]=useState(0),[refresh,setRefresh]=useState(0);
 const pending=useRef<Update|null>(null),installing=useRef(false),checking=useRef(false),deadlineRef=useRef<number|null>(null);
 useEffect(()=>{let disposed=false;let timer:ReturnType<typeof setInterval>|undefined,checkTimer:ReturnType<typeof setInterval>|undefined;
  async function start(){
   const {isTauri}=await import('@tauri-apps/api/core');
   if(disposed)return;
   if(!isTauri()){setMessage('The web app updates when you reload the page.');return}
   if(process.env.NEXT_PUBLIC_DESKTOP_PLATFORM==='android'){setMessage('Android updates require a new APK and the system installer. Automatic in-app installation is not available yet.');return}
   if(process.env.NEXT_PUBLIC_UPDATER_CONFIGURED!=='1'){setMessage('Signed app updates are not configured yet. This app will not install unverified files.');return}
   const {check}=await import('@tauri-apps/plugin-updater');
   async function checkForUpdate(){if(checking.current||installing.current)return;checking.current=true;try{const update=await check({timeout:15000});if(disposed){await update?.close();return}if(!update){if(pending.current)await pending.current.close();pending.current=null;deadlineRef.current=null;setVersion(null);setDeadline(null);setMessage('Your app is up to date.');try{localStorage.removeItem(KEY)}catch{}return}if(pending.current)await pending.current.close();pending.current=update;let previous=null;try{previous=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}const due=updateDeadline(update.version,update.date,previous,Date.now());deadlineRef.current=due;setDeadline(due);setVersion(update.version);setNow(Date.now());try{localStorage.setItem(KEY,JSON.stringify({version:update.version,deadline:due}))}catch{}setMessage('A signed update is available.');}catch{if(!disposed)setMessage('Could not check for updates. Connect to the internet and try again.')}finally{checking.current=false}}
   async function tick(){const current=Date.now();setNow(current);if(!pending.current||!deadlineRef.current||current<deadlineRef.current||installing.current)return;try{if(sessionStorage.getItem('advocate-unsaved-chat')==='1'||sessionStorage.getItem('advocate-unsaved-draft')==='1'){setMessage('Update due. Save or clear your current work to continue.');return}}catch{setMessage('Update paused because unsaved work could not be checked.');return}installing.current=true;setMessage('Downloading and installing the signed update…');try{await pending.current.downloadAndInstall();const {relaunch}=await import('@tauri-apps/plugin-process');await relaunch()}catch{setMessage('The update could not be installed. Check your connection and retry.');installing.current=false}}
   await checkForUpdate();if(disposed)return;void tick();timer=setInterval(()=>{void tick()},1000);checkTimer=setInterval(()=>{void checkForUpdate()},60*60*1000);
  }
  void start().catch(()=>{if(!disposed)setMessage('Updates are unavailable in this app.')});return()=>{disposed=true;if(timer)clearInterval(timer);if(checkTimer)clearInterval(checkTimer);if(pending.current){void pending.current.close();pending.current=null}deadlineRef.current=null};
 },[refresh]);
 return <UpdatesContext.Provider value={{message,version,deadline,now,checkNow:()=>setRefresh(x=>x+1)}}>{children}</UpdatesContext.Provider>;
}
function remaining(ms:number){if(ms<=0)return 'now';const minutes=Math.ceil(ms/60000),h=Math.floor(minutes/60),m=minutes%60;return h?`${h}h ${m}m`:`${m}m`}
export function UpdateNotice(){const {message,version,deadline,now}=useContext(UpdatesContext);if(!version||!deadline)return null;return <div className="update-notice" role="status"><span>Update {version} {now>=deadline?'is due':`in ${remaining(deadline-now)}`}. {message}</span></div>}
export function UpdateSettings(){const {message,version,deadline,now,checkNow}=useContext(UpdatesContext);return <div className="setting-row"><div><strong>App updates</strong><p>{message}{version&&deadline?` Version ${version}; ${now>=deadline?'due now':`scheduled in ${remaining(deadline-now)}`}.`:''}</p><p>Signed desktop updates install after a 24-hour window when the app is open. Unsaved work pauses installation.</p></div><button className="secondary" disabled={message.startsWith('Downloading')} onClick={checkNow}>Check updates</button></div>}
