import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 80, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold"
          style={{ background: '#1F5E2C', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }}
        >
          ✅ {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
