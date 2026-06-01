import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { Card, CardContent } from '@/components/ui/card'
import { IMAGES } from '@/lib/images'

const testimonials = [
  {
    name: 'Aditya Sharma',
    role: 'Entrepreneur',
    rating: 5,
    text: 'FITGENIX changed my life. Lost 18kg in 4 months with their Elite plan. The trainers are world-class and the vibe is unmatched.',
  },
  {
    name: 'Meera Patel',
    role: 'Marketing Director',
    rating: 5,
    text: 'The luxury feel combined with serious training — finally a gym that matches my standards. Personal training here is exceptional.',
  },
  {
    name: 'Karan Mehta',
    role: 'Software Engineer',
    rating: 5,
    text: 'Best investment I ever made. Premium equipment, clean facility, and the AI assistant helps me stay on track with my diet and workouts.',
  },
  {
    name: 'Divya Nair',
    role: 'Fitness Enthusiast',
    rating: 5,
    text: "From day one, the team made me feel like an athlete. The transformation gallery isn't marketing — it's real. I'm living proof.",
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-red-500 text-red-500" />
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="WHAT OUR MEMBERS SAY"
          description="Join thousands who've elevated their fitness journey at FITGENIX."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Card className="h-full hover:border-red-500/30 hover:shadow-[0_0_30px_rgba(239,68,68,0.08)]">
                  <CardContent className="p-6 sm:p-8">
                    <Quote className="h-8 w-8 text-red-500/30 mb-4" />
                    <p className="text-zinc-300 leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                    <div className="flex items-center gap-4">
                      <OptimizedImage
                        src={IMAGES.testimonials[i]}
                        alt={t.name}
                        className="h-14 w-14 rounded-full object-cover object-center ring-2 ring-red-500/40 shrink-0"
                      />
                      <div>
                        <Stars count={t.rating} />
                        <p className="mt-1 font-semibold text-white">{t.name}</p>
                        <p className="text-sm text-zinc-500">{t.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
