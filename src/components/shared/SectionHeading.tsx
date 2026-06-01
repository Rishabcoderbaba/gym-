import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  label,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'mb-14',
        align === 'center' && 'text-center mx-auto max-w-2xl',
        className
      )}
    >
      <span className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] text-red-500 border border-red-500/30 bg-red-500/5">
        {label}
      </span>
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white tracking-wide leading-none">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-zinc-400 text-base sm:text-lg leading-relaxed">{description}</p>
      )}
    </motion.div>
  )
}
