import { useState } from 'react'

export default function ArticleCard({
  title,
  source = 'Source',
  time = '2h ago',
  excerpt = 'Short description preview goes here to test wrapping.',
  url = '#',
  image,
  priority = false,
  className = '',
  selected = false,
  onPreview,
  topics = []
}){
  const [loaded,setLoaded]=useState(false)

  return (
    <article className={`card ${selected?'is-selected':''} ${className}`.trim()} aria-label={title}>
      {image ? (
        <div className={`media ${loaded?'is-loaded':''}`}>
          <img
            src={image}
            alt={title}
            loading={priority?'eager':'lazy'}
            onLoad={()=>setLoaded(true)}
            className={loaded?'':'img--hidden'}
          />
        </div>
      ) : null}

      <h2 className="card__title line-clamp-2" style={{marginTop:12}}>
        <a className="card__title-link" href={url} target="_blank" rel="noopener noreferrer">
          {title}
        </a>
      </h2>

      <div className="meta" aria-label="article meta">
        <span>{source}</span><span className="dot" aria-hidden="true" /><span>{time}</span>
      </div>

      <p className="card__excerpt line-clamp-3">{excerpt}</p>

      <div className="card__footer">
        <div className="tags">
          {topics.slice(0,2).map(t => <span key={t} className="pill">{t}</span>)}
        </div>
        {onPreview && <button className="btn btn-ghost btn--sm" onClick={onPreview}>Preview</button>}
      </div>
    </article>
  )
}