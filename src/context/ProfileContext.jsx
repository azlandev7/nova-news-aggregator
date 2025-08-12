import { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_PROFILE, loadProfile, saveProfile } from '../utils/storage'

const ProfileContext = createContext()

export function ProfileProvider({ children }){
  const [profile, setProfile] = useState(DEFAULT_PROFILE)
  const [ready, setReady] = useState(false)

  useEffect(()=>{ setProfile(loadProfile()); setReady(true) }, [])

  const replaceProfile = (p) => { saveProfile(p); setProfile(p) }
  const updateProfile = (patch) => setProfile(prev => { const next = { ...prev, ...patch }; saveProfile(next); return next })
  const resetProfile = () => { saveProfile(DEFAULT_PROFILE); setProfile(DEFAULT_PROFILE) }

  return (
    <ProfileContext.Provider value={{ profile, ready, replaceProfile, updateProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile(){ return useContext(ProfileContext) }