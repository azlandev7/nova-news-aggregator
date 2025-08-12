import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUI } from '../context/UIContext'

const COMMANDS = [
  { label: 'Home', action: 'nav', to: '/' },
  { label: 'Customize', action: 'nav', to: '/customize' },
  { label: 'Category: World', action: 'nav', to: '/category/world' },
  { label: 'Category: Technology', action: 'nav', to: '/category/technology' },
  { label: 'Category: Business', action: 'nav', to: '/category/business' },
  { label: 'Category: Sports', action: 'nav', to: '/category/sports' },
  { label: 'Category: Science', action: 'nav', to: '/category/science' },
  { label: 'Category: Health', action: 'nav', to: '/category/health' },
  { label: 'Category: Entertainment', action: 'nav', to: '/category/entertainment' },
  { label: 'Category: Startups', action: 'nav', to: '/category/startups' },
  { label: 'Toggle Theme', action: 'theme' },
]

export default function CommandPalette(){
  const { paletteOpen, setPaletteOpen } = useUI()
  const [q,setQ] = useState('')
  const nav = useNavigate()
  const loc = useLocation()
  const inputRef = useRef(null)
  const [sel, setSel] = useState(0)

  useEffect(()=>{ if(paletteOpen){ setQ(''); setSel(0); setTimeout(()=> inputRef.current?.focus(), 0) } },[paletteOpen])
  useEffect(()=>{ setPaletteOpen(false) },[loc.pathname])

  const items = useMemo(()=>{
    const base = q ? COMMANDS.filter(c=> c.label.toLowerCase().includes(q.toLowerCase())) : COMMANDS
    if(q && !base.length) return [{ label: `Search “${q}”`, action: 'search', q }]
    if(q) return [{ label: `Search “${q}”`, action: 'search', q }, ...base]
    return base
  },[q])

  const run = (cmd) => {
    if(!cmd) return
    if(cmd.action === 'nav') nav(cmd.to)
    else if(cmd.action === 'search') nav(`/search?q=${encodeURIComponent(cmd.q)}`)
    else if(cmd.action === 'theme'){
      const ev = new CustomEvent('novanews:cycle-theme'); window.dispatchEvent(ev)
    }
    setPaletteOpen(false)
  }

  if(!paletteOpen) return null

  return (
    <div className="pal">
      <div className="pal__box" role="dialog" aria-modal="true" aria-label="Command palette">
        <input ref={inputRef} className="pal__input" placeholder="Type a command or search…" value={q} onChange={e=> setQ(e.target.value)} onKeyDown={(e)=>{
          if(e.key==='Escape'){ setPaletteOpen(false) }
          if(e.key==='ArrowDown'){ e.preventDefault(); setSel(s=> Math.min(s+1, items.length-1)) }
          if(e.key==='ArrowUp'){ e.preventDefault(); setSel(s=> Math.max(s-1, 0)) }
          if(e.key==='Enter'){ run(items[sel]) }
        }} />
        <div className="pal__list">
          {items.map((it,i)=> (
            <button key={i} className={`pal__item ${i===sel?'is-sel':''}`} onClick={()=> run(it)}>
              {it.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}