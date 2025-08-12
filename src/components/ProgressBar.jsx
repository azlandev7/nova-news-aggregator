export default function ProgressBar({ step, total }){
  const pct = Math.max(0, Math.min(100, Math.round((step / total) * 100)));
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <div className="progress__bar" style={{ width:`${pct}%` }} />
    </div>
  );
}