export default function Spinner({ label = 'Loading more articles…' }){
  return (
    <div role="status" aria-live="polite" className="spinner-wrap">
      <div className="spinner" aria-hidden="true" />
      <span className="spinner__label">{label}</span>
    </div>
  )
}