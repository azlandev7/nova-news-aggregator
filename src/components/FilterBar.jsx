import { useEffect, useMemo, useState } from 'react'
import Chip from './Chip'

export default function FilterBar({ items, onChange }){
  const [selected, setSelected] = useState([])
  const [sort, setSort] = useState('new')

  const sources = useMemo(()=>{
    const map = new Map()
    items.forEach(i=> map.set(i.source, (map.get(i.source)||0)+1))
    return Array.from(map.entries()).map(([name,count])=>({name,count}))
  },[items])

  useEffect(()=>{ onChange({ sources: selected, sort }) },[selected, sort])

  return (
    <div className="filters">
      <div className="filters__row">
        <div className="filters__group">
          <span className="filters__label">Sources</span>
          <div className="chips">
            {sources.map(s => (
              <Chip key={s.name} label={`${s.name} (${s.count})`} selected={selected.includes(s.name)} onToggle={()=>{
                setSelected(prev=> prev.includes(s.name) ? prev.filter(x=>x!==s.name) : [...prev, s.name])
              }} />
            ))}
          </div>
        </div>
        <div className="filters__group">
          <span className="filters__label">Sort</span>
          <div className="chips">
            <Chip label="Newest" selected={sort==='new'} onToggle={()=> setSort('new')} />
            <Chip label="Oldest" selected={sort==='old'} onToggle={()=> setSort('old')} />
          </div>
        </div>
        <button className="btn btn-ghost" onClick={()=>{ setSelected([]); setSort('new') }}>Reset</button>
      </div>
    </div>
  )
}