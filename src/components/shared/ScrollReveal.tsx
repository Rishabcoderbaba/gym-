import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type ScrollRevealProps = HTMLMotionProps<'div'> & {
  children: React.ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  /** When true, content stays fully visible (only subtle motion) — use on image sections */
  preserveVisibility?: boolean
}

const offsets = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  preserveVisibility = false,
  ...props
}: ScrollRevealProps) {
  const offset = offsets[direction]

  return (
    <motion.div
      initial={{
        opacity: preserveVisibility ? 1 : 0,
        ...(preserveVisibility ? { y: 16, x: 0 } : offset),
      }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
