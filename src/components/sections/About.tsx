import { Award, Users, Dumbbell, TrendingUp } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'
import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { IMAGES } from '@/lib/images'

const highlights = [
  {
    icon: Award,
    title: 'Award-Winning Facility',
    desc: 'Recognized as Mumbai\'s top luxury fitness destination with industry-leading standards.',
  },
  {
    icon: Users,
    title: 'Certified Trainers',
    desc: 'ACE & NASM certified professionals dedicated to your transformation journey.',
  },
  {
    icon: Dumbbell,
    title: 'Elite Equipment',
    desc: 'Hammer Strength, Technogym, and Rogue — the same gear used by pro athletes.',
  },
  {
    icon: TrendingUp,
    title: 'Proven Results',
    desc: '15,000+ successful transformations with science-backed training methodologies.',
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="About FITGENIX"
          title="WHERE CHAMPIONS ARE FORGED"
          description="More than a gym — a transformation headquarters built for those who refuse to settle."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <ScrollReveal direction="left" preserveVisibility>
            <div className="relative rounded-2xl overflow-hidden group border border-red-500/10">
              <OptimizedImage
                src={IMAGES.about}
                alt="FITGENIX state-of-the-art gym floor"
                className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 image-overlay-subtle pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 glass rounded-xl p-4">
                <p className="font-display text-2xl text-white tracking-wide">
                  EST. 2018 — MUMBAI
                </p>
                <p className="text-sm text-zinc-400 mt-1">
                  Redefining luxury fitness in India
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.15}>
            <div className="space-y-6">
              <p className="text-lg text-zinc-300 leading-relaxed">
                At <span className="text-red-500 font-semibold">FITGENIX</span>, we fuse
                cutting-edge science with relentless motivation. Our 25,000 sq. ft. facility
                houses premium zones for every training style — designed to push limits and
                deliver measurable results.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                From first-time gym-goers to competitive athletes, our certified team crafts
                personalized programs that transform bodies and minds. Join the elite community
                that doesn&apos;t just work out — they evolve.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {highlights.slice(0, 2).map((item) => (
                  <div key={item.title} className="glass rounded-xl p-4">
                    <item.icon className="h-6 w-6 text-red-500 mb-2" />
                    <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 h-full hover:border-red-500/30 transition-colors group">
                <item.icon className="h-8 w-8 text-red-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 glass rounded-2xl p-8 sm:p-12">
          <AnimatedCounter value={15000} suffix="+" label="Members Transformed" />
          <AnimatedCounter value={50} suffix="+" label="Expert Trainers" />
          <AnimatedCounter value={25} suffix="K" label="Sq. Ft. Facility" />
          <AnimatedCounter value={98} suffix="%" label="Satisfaction Rate" />
        </div>
      </div>
    </section>
  )
}
