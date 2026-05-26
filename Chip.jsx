export default function Chip({ label, color = '#1F5E2C', bg = '#DDE8D7', className = '' }) {
  return (
    <span
      className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${className}`}
      style={{ background: bg, color }}
    >
      {label}
    </span>
  )
}
