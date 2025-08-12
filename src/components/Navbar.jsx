import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useUI } from '../context/UIContext'
import ThemeToggle from './ThemeToggle'

export default function Navbar(){
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const loc = useLocation()
  const { setPaletteOpen } = useUI()

  useEffect(()=>{ setQ('') },[loc.pathname])

  useEffect(()=>{
    const h = (e)=>{
      const k = e.key.toLowerCase()
      const meta = e.metaKey || e.ctrlKey
      if((meta && k==='k') || (e.shiftKey && k==='k')){ e.preventDefault(); setPaletteOpen(true) }
      if(k==='/' && !(e.metaKey||e.ctrlKey||e.altKey)){ const el = document.querySelector('.input--search'); if(el){ e.preventDefault(); el.focus() } }
    }
    window.addEventListener('keydown', h)
    return ()=> window.removeEventListener('keydown', h)
  },[setPaletteOpen])

  const onSubmit = (e)=>{
    e.preventDefault()
    const v = q.trim()
    if(!v) return
    navigate(`/search?q=${encodeURIComponent(v)}`)
  }

  return (
    <div className="nav-shell">
      <div className="container nav nav--premium">
        <Link to="/" className="brand brand--premium" aria-label="NovaNews Home">
          <span className="logo-dot" aria-hidden="true" />
          NovaNews
        </Link>

        <nav className="nav__links" aria-label="Primary">
          <NavLink to="/" end className="nav__link">Home</NavLink>
          <NavLink to="/customize" className="nav__link">Customize</NavLink>
        </nav>

        <div className="spacer" />

        <button className="btn btn-nav" onClick={()=> setPaletteOpen(true)} title="Command palette">⌘K</button>

        <form onSubmit={onSubmit} aria-label="Search" className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 21l-4.2-4.2M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4z"
                  fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            className="input input--search search__input"
            placeholder="Search headlines…"
            value={q}
            onChange={e=> setQ(e.target.value)}
          />
        </form>

        <ThemeToggle />
      </div>
    </div>
  )
}