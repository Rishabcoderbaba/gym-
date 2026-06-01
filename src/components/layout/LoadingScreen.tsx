import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell } from 'lucide-react'

type LoadingScreenProps = {
  isLoading: boolean
}

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <div className="absolute inset-0 grid-pattern opacity-50" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="relative mb-8"
          >
            <div className="absolute inset-0 rounded-full bg-red-500/20 blur-2xl scale-150" />
            <Dumbbell className="relative h-16 w-16 text-red-500" strokeWidth={1.5} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-5xl sm:text-6xl tracking-[0.15em] text-white neon-text"
          >
            FITGENIX
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
            className="mt-8 h-0.5 w-48 origin-left bg-gradient-to-r from-red-600 via-red-500 to-transparent"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-4 text-xs uppercase tracking-[0.3em] text-zinc-500"
          >
            Unleash Your Power
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
