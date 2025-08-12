import { useEffect } from 'react'
import { useUI } from '../context/UIContext'

export default function ThemeToggle(){
  const { theme, cycleTheme } = useUI()

  useEffect(()=>{
    const h = ()=> cycleTheme()
    window.addEventListener('novanews:cycle-theme', h)
    return ()=> window.removeEventListener('novanews:cycle-theme', h)
  },[cycleTheme])

  return (
    <button className="btn" onClick={cycleTheme} title={`Theme: ${theme}`}>{theme === 'Theme' ? 'Theme' : theme === 'light' ? 'Light' : 'Dark'}</button>
  )
}