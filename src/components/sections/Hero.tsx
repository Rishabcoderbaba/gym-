import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { IMAGES } from '@/lib/images'

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          src={IMAGES.hero}
          alt="Premium gym interior with professional equipment"
          className="h-full w-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-overlay pointer-events-none" />
        <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      </div>

      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-red-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-red-500/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glass text-xs font-semibold uppercase tracking-widest text-red-400"
          >
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            Mumbai&apos;s Premium Fitness Destination
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 0.8 }}
            className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] leading-[0.9] text-white tracking-wide max-w-4xl drop-shadow-lg"
          >
            UNLEASH YOUR{' '}
            <span className="text-gradient-red neon-text">STRONGEST</span>
            <br />
            VERSION
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 }}
            className="mt-6 max-w-xl text-lg sm:text-xl text-zinc-300 leading-relaxed drop-shadow-md"
          >
            Transform your body with professional training, nutrition guidance, and
            world-class equipment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button size="lg" className="neon-red text-base" asChild>
              <a href="#contact">Join Now</a>
            </Button>
            <Button size="lg" variant="outline" className="text-base group" asChild>
              <a href="#contact">
                <Play className="h-4 w-4 fill-current group-hover:text-red-400 transition-colors" />
                Book Free Trial
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            className="mt-16 flex items-center gap-8 text-sm text-zinc-400"
          >
            <div>
              <span className="block font-display text-3xl text-white">15K+</span>
              Members Transformed
            </div>
            <div className="h-10 w-px bg-zinc-800" />
            <div>
              <span className="block font-display text-3xl text-white">50+</span>
              Expert Trainers
            </div>
            <div className="h-10 w-px bg-zinc-800 hidden sm:block" />
            <div className="hidden sm:block">
              <span className="block font-display text-3xl text-white">24/7</span>
              AI Fitness Support
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#plans"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 3 },
          y: { repeat: Infinity, duration: 2 },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-500 hover:text-red-400 transition-colors"
        aria-label="Scroll to plans"
      >
        <span className="text-xs uppercase tracking-widest">Explore</span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  )
}
