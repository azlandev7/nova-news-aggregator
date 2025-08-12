export default function ClusterNav({ clusters }){
  if(!clusters?.length) return null
  return (
    <div className="clusters-nav">
      {clusters.map(c=> (
        <a key={c.key} className="chip" href={`#cluster-${c.key}`}>{c.label}</a>
      ))}
    </div>
  )
}