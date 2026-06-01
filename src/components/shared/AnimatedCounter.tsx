import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { cn } from '@/lib/utils'

type AnimatedCounterProps = {
  value: number
  suffix?: string
  prefix?: string
  label: string
  duration?: number
  className?: string
}

export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  label,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return

    let start = 0
    const end = value
    const startTime = performance.now()
    const ms = duration * 1000

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / ms, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      start = Math.floor(eased * end)
      setCount(start)
      if (progress < 1) requestAnimationFrame(tick)
      else setCount(end)
    }

    requestAnimationFrame(tick)
  }, [isInView, value, duration])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={cn('text-center', className)}
    >
      <div className="font-display text-5xl sm:text-6xl text-gradient-red tracking-wide">
        {prefix}
        {count.toLocaleString('en-IN')}
        {suffix}
      </div>
      <p className="mt-2 text-sm uppercase tracking-widest text-zinc-500">{label}</p>
    </motion.div>
  )
}
