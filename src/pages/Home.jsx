import { useEffect, useRef, useState } from 'react'
import Spinner from '../components/Spinner'
import ArticleCard from '../components/ArticleCard'
import SkeletonCard from '../components/SkeletonCard'
import { useProfile } from '../context/ProfileContext'
import { fetchPage } from '../utils/feedAdapter'
import { prefetchJson } from '../utils/prefetch'
import { useUI } from '../context/UIContext'
import useReveal from '../hooks/useReveal'


export default function Home(){
  const { profile, ready } = useProfile()
  const { setPaletteOpen } = useUI()

  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [initialLoading, setInitialLoading] = useState(true)
  const [isFetching, setIsFetching] = useState(false)
  const [error, setError] = useState(null)
  const [sel, setSel] = useState(-1)
  const sentinelRef = useRef(null)

  useEffect(()=>{
    if(!ready) return
    let alive = true
    setInitialLoading(true)
    setError(null)
    fetchPage(1, profile)
      .then(({ items, hasMore }) => {
        if(!alive) return
        setItems(items)
        setHasMore(hasMore)
        setPage(2)
        if(hasMore) prefetchJson('/data/news-2.json')
        setSel(-1)
      })
      .catch(e => alive && setError(e.message || 'Failed to load'))
      .finally(() => alive && setInitialLoading(false))
    return ()=> { alive = false }
  }, [
    ready,
    profile.region,
    profile.language,
    profile.topics?.join(','),
    profile.sources?.join(','),
    profile.keywords,
    profile.mute
  ])

  const fetchNext = () => {
    if (isFetching || !hasMore) return
    setIsFetching(true)
    setError(null)
    fetchPage(page, profile)
      .then(({ items: next, hasMore: h }) => {
        setItems(prev => {
          const seen = new Set(prev.map(x => x.url || x.id))
          const merged = next.filter(x => !seen.has(x.url || x.id))
          return prev.concat(merged)
        })
        setHasMore(h)
        const nextPage = page + 1
        setPage(nextPage)
        if(h) prefetchJson(`/data/news-${nextPage+1}.json`)
      })
      .catch(e => setError(e.message || 'Failed to load more'))
      .finally(() => setIsFetching(false))
  }

  useEffect(() => {
    const el = sentinelRef.current
    if (!el || !hasMore) return
    const obs = new IntersectionObserver((entries) => {
      const [entry] = entries
      if (entry.isIntersecting) fetchNext()
    }, { root: null, rootMargin: '600px 0px', threshold: 0 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [hasMore])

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

  const gridClass = `grid ${profile?.density === 'compact' ? 'grid--compact' : ''}`
  const cardClass = `${profile?.density === 'compact' ? 'card--compact' : ''} js-reveal`

  return (
    <section className="container pad">
      <h1 className="sr-only">Your news feed</h1>

      {ready && (
        <p style={{color:'var(--muted)',marginTop:0,marginBottom:12}}>
          Preferences: <strong>{profile?.topics?.slice(0,3).join(', ') || 'No topics'}</strong> · Density: <strong>{profile?.density}</strong>
        </p>
      )}

      <div className={gridClass} aria-label="Articles list">
        {initialLoading
          ? Array.from({length:9}).map((_,i)=> <SkeletonCard key={i} />)
          : items.map((item,i)=>(
              <ArticleCard
                key={(item.url||'')+item.id}
                className={cardClass}
                title={item.title}
                source={item.source}
                time={item.time}
                excerpt={item.excerpt}
                url={item.url}
                image={item.image}
                priority={i<3}
                selected={i===sel}
              />
            ))
        }
      </div>

      {!initialLoading && items.length===0 && !error && <div className="note">No articles match your preferences.</div>}

      {error && (
        <div className="note note--error">
          {error}
          <button className="btn btn-ghost" onClick={fetchNext} style={{marginLeft:10}}>Retry</button>
        </div>
      )}

      {isFetching && <Spinner label="Loading more articles…" />}
      {!hasMore && !initialLoading && <div className="note">You’re all caught up for now.</div>}

      <div id="sentinel" ref={sentinelRef} aria-hidden="true" style={{height:1}} />
    </section>
  )
}