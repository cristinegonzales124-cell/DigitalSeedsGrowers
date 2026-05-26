import { motion } from 'framer-motion'

export default function ProgressBar({ pct, height = 8, color = '#1F5E2C' }) {
  return (
    <div className="pbar-track w-full" style={{ height }}>
      <motion.div
        className="pbar-fill"
        style={{ height, backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(pct, 100)}%` }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  )
}
