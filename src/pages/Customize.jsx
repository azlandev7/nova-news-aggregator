import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import Chip from '../components/Chip'
import { isValidProfile, DEFAULT_PROFILE } from '../utils/storage'
import { useProfile } from '../context/ProfileContext'

const TOTAL_STEPS = 5

const TOPIC_OPTIONS = ['World','Technology','Business','Sports','Science','Health','Entertainment','Politics','Gaming','Startups']
const REGION_OPTIONS = ['PK','US','GB','IN','AE','CA']
const LANGUAGE_OPTIONS = ['en','ur','ar','hi']
const SOURCE_OPTIONS = ['bbc.com','theverge.com','nytimes.com','reuters.com','aljazeera.com','dawn.com']

export default function Customize(){
  const { replaceProfile, resetProfile } = useProfile()
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [form, setForm] = useState(DEFAULT_PROFILE)

  const next = () => setStep(s => Math.min(TOTAL_STEPS, s+1))
  const back = () => setStep(s => Math.max(1, s-1))
  const canFinish = isValidProfile(form)

  const toggleArrayValue = (key, value) => {
    setForm(prev => {
      const arr = new Set(prev[key])
      arr.has(value) ? arr.delete(value) : arr.add(value)
      return { ...prev, [key]: Array.from(arr) }
    })
  }

  const title = useMemo(() => {
    switch(step){
      case 1: return 'Pick your topics'
      case 2: return 'Choose region & language'
      case 3: return 'Select preferred sources'
      case 4: return 'Keywords & mute words'
      case 5: return 'Reading style'
      default: return 'Customize your feed'
    }
  },[step])

  const finish = () => {
    if(!canFinish) return
    replaceProfile(form)
    navigate('/')
  }

  return (
    <section className="container pad">
      <div className="wizard" aria-labelledby="wiz-title">
        <div className="wizard__head">
          <h1 id="wiz-title" className="wizard__title">{title}</h1>
          <span className="wizard__hint">Step {step} of {TOTAL_STEPS}</span>
        </div>
        <ProgressBar step={step} total={TOTAL_STEPS} />

        <div className="pad" style={{paddingLeft:0,paddingRight:0}}>
          {step === 1 && (
            <StepTopics value={form.topics} onToggle={(t)=>toggleArrayValue('topics', t)} />
          )}

          {step === 2 && (
            <StepRegionLanguage
              region={form.region}
              language={form.language}
              onChange={(patch)=> setForm(prev=> ({...prev, ...patch}))}
            />
          )}

          {step === 3 && (
            <StepSources value={form.sources} onToggle={(s)=>toggleArrayValue('sources', s)} />
          )}

          {step === 4 && (
            <StepKeywords
              keywords={form.keywords}
              mute={form.mute}
              onChange={(patch)=> setForm(prev=> ({...prev, ...patch}))}
            />
          )}

          {step === 5 && (
            <StepReading
              density={form.density}
              recency={form.recency}
              onChange={(patch)=> setForm(prev=> ({...prev, ...patch}))}
            />
          )}
        </div>

        <div className="btn-row">
          <button className="btn btn-ghost" onClick={back} disabled={step===1}>Back</button>
          <div style={{display:'flex', gap:10}}>
            <button className="btn btn-ghost" type="button" onClick={resetProfile} title="Reset saved profile to defaults">Reset</button>
            {step < TOTAL_STEPS && (
              <button className="btn btn-primary" onClick={next}>Next</button>
            )}
            {step === TOTAL_STEPS && (
              <button className="btn btn-primary" disabled={!canFinish} onClick={finish}>Finish</button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* --- Step components (same as Step 3 UI) --- */
function StepTopics({ value, onToggle }){
  return (
    <div className="field">
      <p className="wizard__hint">Select at least two topics to personalize your feed.</p>
      <div className="chips" role="group" aria-label="Topics">
        {TOPIC_OPTIONS.map(t => (
          <Chip key={t} label={t} selected={value.includes(t)} onToggle={()=>onToggle(t)} />
        ))}
      </div>
    </div>
  )
}

function StepRegionLanguage({ region, language, onChange }){
  return (
    <div className="field">
      <div className="field">
        <label htmlFor="region">Region</label>
        <select id="region" value={region} onChange={e=>onChange({region:e.target.value})}>
          <option value="">— Select region —</option>
          {REGION_OPTIONS.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="language">Language</label>
        <select id="language" value={language} onChange={e=>onChange({language:e.target.value})}>
          {LANGUAGE_OPTIONS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
    </div>
  )
}

function StepSources({ value, onToggle }){
  return (
    <div className="field">
      <p className="wizard__hint">Pick at least one source (optional if you selected topics).</p>
      <div className="chips" role="group" aria-label="Sources">
        {SOURCE_OPTIONS.map(s => (
          <Chip key={s} label={s} selected={value.includes(s)} onToggle={()=>onToggle(s)} />
        ))}
      </div>
    </div>
  )
}

function StepKeywords({ keywords, mute, onChange }){
  return (
    <div className="field">
      <label htmlFor="kw">Keywords to boost (comma-separated)</label>
      <input id="kw" className="input" value={keywords} onChange={e=>onChange({keywords:e.target.value})} placeholder="e.g., AI, startups, Pakistan" />

      <label htmlFor="mute">Mute words (comma-separated)</label>
      <input id="mute" className="input" value={mute} onChange={e=>onChange({mute:e.target.value})} placeholder="e.g., gossip, rumor" />
    </div>
  )
}

function StepReading({ density, recency, onChange }){
  return (
    <div className="field">
      <fieldset className="field">
        <legend><strong>Card density</strong></legend>
        <div className="chips" role="group" aria-label="Density">
          {['compact','cozy'].map(d => (
            <Chip key={d} label={d} selected={density===d} onToggle={()=> onChange({density:d})} />
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend><strong>Sort preference</strong></legend>
        <div className="chips" role="group" aria-label="Recency">
          {[
            {k:'fresh_first', label:'Fresh first'},
            {k:'top_first', label:'Top first'}
          ].map(opt => (
            <Chip key={opt.k} label={opt.label} selected={recency===opt.k} onToggle={()=> onChange({recency:opt.k})} />
          ))}
        </div>
      </fieldset>
    </div>
  )
}