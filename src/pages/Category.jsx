import { useParams } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import { fetchPage } from '../utils/feedAdapter'
import { useProfile } from '../context/ProfileContext'
import SkeletonCard from '../components/SkeletonCard'
import ArticleCard from '../components/ArticleCard'
import Spinner from '../components/Spinner'
import FilterBar from '../components/FilterBar'
import { prefetchJson } from '../utils/prefetch'
import { useUI } from '../context/UIContext'
import useReveal from '../hooks/useReveal'
import { clusterItems } from '../utils/cluster'
import ClusterSection from '../components/ClusterSection'
import ClusterNav from '../components/ClusterNav'

export default function Category(){
  const { slug } = useParams()
  const category = (slug||'').toLowerCase()
  const title = useMemo(()=> category.charAt(0).toUpperCase()+category.slice(1),[category])
  const { profile } = useProfile()
  const { setPaletteOpen } = useUI()

  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [initialLoading, setInitialLoading] = useState(true)
  const [isFetching, setIsFetching] = useState(false)
  const [error, setError] = useState(null)
  const [view, setView] = useState({ sources: [], sort: 'new' })
  const [sel, setSel] = useState(-1)
  const sentinelRef = useRef(null)

  useEffect(()=>{
    let alive=true
    setInitialLoading(true)
    setError(null)
    fetchPage(1, profile, { category })
      .then(({items,hasMore})=>{ if(!alive) return; setItems(items); setHasMore(hasMore); setPage(2); if(hasMore) prefetchJson('/data/news-2.json'); setSel(items.length?0:-1) })
      .catch(e=> alive && setError(e.message||'Failed to load'))
      .finally(()=> alive && setInitialLoading(false))
    return ()=>{ alive=false }
  },[category, profile.region, profile.language, profile.topics?.join(','), profile.sources?.join(','), profile.keywords, profile.mute])

  const fetchNext = () => {
    if (isFetching || !hasMore) return
    setIsFetching(true)
    setError(null)
    fetchPage(page, profile, { category })
      .then(({items:next,hasMore:h})=>{
        setItems(prev=>{
          const seen=new Set(prev.map(x=> x.url||x.id))
          const merged=next.filter(x=> !seen.has(x.url||x.id))
          return prev.concat(merged)
        })
        setHasMore(h)
        const nextPage=page+1
        setPage(nextPage)
        if(h) prefetchJson(`/data/news-${nextPage+1}.json`)
      })
      .catch(e=> setError(e.message||'Failed to load more'))
      .finally(()=> setIsFetching(false))
  }

  useEffect(()=>{
    const el=sentinelRef.current
    if(!el || !hasMore) return
    const obs=new IntersectionObserver((entries)=>{
      const [entry]=entries
      if(entry.isIntersecting) fetchNext()
    },{ root:null, rootMargin:'600px 0px', threshold:0 })
    obs.observe(el)
    return ()=> obs.disconnect()
  },[hasMore])

  useReveal([items.length])

  useEffect(()=>{
    const h = (e)=>{
      if(initialLoading) return
      const k = e.key.toLowerCase()
      const meta = e.metaKey || e.ctrlKey
      if((meta && k==='k') || (e.shiftKey && k==='k')){ e.preventDefault(); setPaletteOpen(true); return }
      if(k==='j'){ setSel(s=> Math.min(s+1, items.length-1)) }
      if(k==='k'){ setSel(s=> Math.max(s-1, 0)) }
      if(k==='enter' && sel>=0){ const it=items[sel]; if(it?.url) window.open(it.url, '_blank', 'noopener') }
      if(k==='/' && !(e.metaKey||e.ctrlKey||e.altKey)){ const el = document.querySelector('.input--search'); if(el){ e.preventDefault(); el.focus() } }
    }
    window.addEventListener('keydown', h)
    return ()=> window.removeEventListener('keydown', h)
  },[items, sel, initialLoading, setPaletteOpen])

  const filtered = useMemo(()=>{
    let out = items
    if(view.sources.length) out = out.filter(i=> view.sources.includes(i.source))
    if(view.sort==='new') out = [...out].sort((a,b)=> b.ts-a.ts)
    if(view.sort==='old') out = [...out].sort((a,b)=> a.ts-b.ts)
    return out
  },[items, view])

  const clusters = useMemo(()=> clusterItems(filtered), [filtered])

  return (
    <section className="container pad">
      <h1 style={{marginTop:0}}>{title}</h1>
      <FilterBar items={items} onChange={setView} />

      {clusters.length>0 && <ClusterNav clusters={clusters} />}

      {initialLoading ? (
        <div className="grid" aria-label="Articles list">
          {Array.from({length:9}).map((_,i)=> <SkeletonCard key={i} />)}
        </div>
      ) : (
        clusters.length ? clusters.map(c=> (
          <ClusterSection key={c.key} id={`cluster-${c.key}`} label={c.label} items={c.items} />
        )) : (
          <div className="note">No articles match the filters.</div>
        )
      )}

      {error && (
        <div className="note note--error">
          {error}
          <button className="btn btn-ghost" onClick={fetchNext} style={{marginLeft:10}}>Retry</button>
        </div>
      )}

      {isFetching && <Spinner label="Loading more articles…" />}
      {!hasMore && !initialLoading && (
        <div className="note">You’re all caught up for now.</div>
      )}

      <div id="sentinel" ref={sentinelRef} aria-hidden="true" style={{height:1}} />
    </section>
  )
}