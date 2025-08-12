const KEY = 'novanews_profile_v1'

export const DEFAULT_PROFILE = {
  topics: [],
  region: '',
  language: 'en',
  sources: [],
  keywords: '',
  mute: '',
  density: 'cozy',        
  recency: 'fresh_first', 
}

export function loadProfile(){
  try{
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : DEFAULT_PROFILE
  }catch(e){
    return DEFAULT_PROFILE
  }
}

export function saveProfile(p){
  try{ localStorage.setItem(KEY, JSON.stringify(p)) }catch(e){  }
}


export function isValidProfile(p){
  const topicOk = (p.topics?.length || 0) >= 2
  const sourceOk = (p.sources?.length || 0) >= 1
  const regionOk = !!p.region
  return (topicOk || sourceOk) && regionOk
}