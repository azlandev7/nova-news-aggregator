import { createContext, useContext, useEffect, useState } from 'react'

const KEY = 'novanews_theme_v1'
const UIContext = createContext()

export function UIProvider({ children }){
  const [theme, setTheme] = useState('Theme')
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(()=>{
    const saved = localStorage.getItem(KEY)
    if(saved) setTheme(saved)
  },[])

  useEffect(()=>{
    localStorage.setItem(KEY, theme)
    const root = document.querySelector('.app')
    if(!root) return
    root.setAttribute('data-theme', theme)
  },[theme])

  const cycleTheme = () => {
    setTheme(prev => prev === 'Theme' ? 'light' : prev === 'light' ? 'dark' : 'Theme')
  }

  const value = { theme, setTheme, cycleTheme, paletteOpen, setPaletteOpen }
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export function useUI(){ return useContext(UIContext) }