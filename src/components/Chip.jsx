export default function Chip({ label, selected = false, onToggle, title }){
  return (
    <button
      type="button"
      className={`chip${selected ? ' is-selected' : ''}`}
      aria-pressed={selected}
      onClick={onToggle}
      title={title || label}
    >
      {label}
    </button>
  );
}