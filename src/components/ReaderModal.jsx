import { useEffect } from 'react'
import { slugifySource } from '../utils/sources'

export default function ReaderModal({ open, item, onClose, onPrev, onNext }){
  useEffect(()=>{
    if(!open) return
    const h = (e)=>{
      if(e.key==='Escape') onClose()
      if(e.key==='ArrowLeft') onPrev?.()
      if(e.key==='ArrowRight') onNext?.()
    }
    window.addEventListener('keydown', h)
    return ()=> window.removeEventListener('keydown', h)
  },[open,onClose,onPrev,onNext])

  if(!open || !item) return null
  const sourceSlug = slugifySource(item.source||'')

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal__box">
        <div className="modal__media">
          {item.image && <img src={item.image} alt="" />}
        </div>
        <div className="modal__body">
          <div className="modal__meta">
            <a className="chip" href={`/source/${sourceSlug}`}>{item.source}</a>
            <span className="dot" />
            <span>{item.time}</span>
          </div>
          <h2 className="modal__title">{item.title}</h2>
          <p className="modal__excerpt">{item.excerpt}</p>
          <div className="modal__actions">
            <a className="btn" href={item.url} target="_blank" rel="noopener noreferrer">Read full story</a>
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
        <button className="modal__close" onClick={onClose} aria-label="Close">×</button>
        <button className="modal__nav left" onClick={onPrev} aria-label="Previous">‹</button>
        <button className="modal__nav right" onClick={onNext} aria-label="Next">›</button>
      </div>
    </div>
  )
}s