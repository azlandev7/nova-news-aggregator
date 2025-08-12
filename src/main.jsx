import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/base.css'
import { ProfileProvider } from './context/ProfileContext'
import { UIProvider } from './context/UIContext'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <UIProvider>
      <ProfileProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ProfileProvider>
    </UIProvider>
  </React.StrictMode>
)

if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('/sw.js').catch(()=>{})
  })
}