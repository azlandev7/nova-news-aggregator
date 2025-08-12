export default function SkeletonCard(){
  return (
    <div className="card skel" aria-hidden="true">
      <div className="line skel title" />
      <div className="line skel meta" />
      <div className="line skel text" />
      <div className="line skel text" />
    </div>
  )
}