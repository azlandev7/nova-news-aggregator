import { useEffect, useState } from 'react'
const KEY = 'novanews_pwa_prompt_dismissed_v1'
export default function InstallPrompt(){
  const [evt, setEvt] = useState(null)
  const [open, setOpen] = useState(false)
  useEffect(()=>{
    const dismissed = localStorage.getItem(KEY) === '1'
    if(dismissed) return
    const h = (e)=>{ e.preventDefault(); setEvt(e); setOpen(true) }
    const a = ()=>{ setOpen(false); setEvt(null); localStorage.setItem(KEY, '1') }
    window.addEventListener('beforeinstallprompt', h)
    window.addEventListener('appinstalled', a)
    return ()=>{ window.removeEventListener('beforeinstallprompt', h); window.removeEventListener('appinstalled', a) }
  },[])
  if(!open) return null
  return (
    <div className="pwa-prompt" role="dialog" aria-live="polite">
      <div className="pwa-prompt__box">
        <div className="pwa-prompt__txt">Install NovaNews for a faster, app-like experience</div>
        <div className="pwa-prompt__actions">
          <button className="btn btn-ghost" onClick={()=>{ localStorage.setItem(KEY,'1'); setOpen(false) }}>Not now</button>
          <button className="btn" onClick={async()=>{ if(!evt) return; await evt.prompt(); setOpen(false); localStorage.setItem(KEY,'1') }}>Install</button>
        </div>
      </div>
    </div>
  )
}