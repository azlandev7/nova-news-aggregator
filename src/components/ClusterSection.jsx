import ArticleCard from './ArticleCard'

export default function ClusterSection({ id, label, items, cardClass, onPreview, startIndex=0 }){
  return (
    <section id={id} className="cluster">
      <div className="cluster__head">{label}</div>
      <div className="grid" aria-label={label}>
        {items.map((item,i)=>(
          <ArticleCard
            key={(item.url||'')+item.id}
            className={`js-reveal ${cardClass||''}`}
            title={item.title}
            source={item.source}
            time={item.time}
            excerpt={item.excerpt}
            url={item.url}
            image={item.image}
            onPreview={onPreview ? ()=> onPreview(startIndex+i) : undefined}
          />
        ))}
      </div>
    </section>
  )
}