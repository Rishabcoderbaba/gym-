import {
  HeartPulse,
  Dumbbell,
  Activity,
  UserCheck,
  Apple,
  ShowerHead,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { IMAGES } from '@/lib/images'

const facilities = [
  {
    icon: HeartPulse,
    title: 'Cardio Zone',
    desc: 'Premium treadmills, rowers, and assault bikes with immersive screens.',
    image: IMAGES.facilities.cardio,
  },
  {
    icon: Dumbbell,
    title: 'Strength Training',
    desc: 'Olympic platforms, power racks, and free weights for serious gains.',
    image: IMAGES.facilities.strength,
  },
  {
    icon: Activity,
    title: 'Functional Training',
    desc: 'Battle ropes, kettlebells, TRX, and turf for athletic performance.',
    image: IMAGES.facilities.functional,
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    desc: 'Private studios with 1-on-1 coaching from certified experts.',
    image: IMAGES.facilities.personal,
  },
  {
    icon: Apple,
    title: 'Nutrition Guidance',
    desc: 'In-house nutritionists and supplement bar for optimal fueling.',
    image: IMAGES.facilities.nutrition,
  },
  {
    icon: ShowerHead,
    title: 'Locker Rooms',
    desc: 'Luxury showers, sauna, and premium amenities for post-workout recovery.',
    image: IMAGES.facilities.locker,
  },
]

export function Facilities() {
  return (
    <section id="facilities" className="relative py-24 sm:py-32 bg-zinc-950">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Facilities"
          title="WORLD-CLASS TRAINING ZONES"
          description="Every corner of FITGENIX is engineered for performance, recovery, and results."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, i) => (
            <ScrollReveal key={facility.title} delay={i * 0.06} preserveVisibility>
              <motion.article
                whileHover={{ scale: 1.02 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] min-h-[320px] cursor-default bg-zinc-900"
              >
                <OptimizedImage
                  src={facility.image}
                  alt={facility.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 image-overlay-subtle pointer-events-none" />
                <div className="absolute inset-0 border border-transparent group-hover:border-red-500/40 rounded-2xl transition-colors duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <facility.icon className="h-8 w-8 text-red-500 mb-3 drop-shadow-lg" />
                  <h3 className="font-display text-2xl text-white tracking-wide drop-shadow-md">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                    {facility.desc}
                  </p>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
