import { motion } from 'framer-motion'
import { Check, Crown, Zap, Star } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const plans = [
  {
    name: 'Basic',
    price: '₹999',
    period: '/month',
    icon: Zap,
    features: ['Gym Access', 'Locker Facility', 'Free Assessment'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '₹1,999',
    period: '/month',
    icon: Star,
    features: [
      'Everything in Basic',
      'Personal Trainer',
      'Diet Plan',
      'Progress Tracking',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: '₹3,499',
    period: '/month',
    icon: Crown,
    features: [
      'Everything in Pro',
      'Premium Equipment Access',
      'Advanced Nutrition Support',
      'Priority Assistance',
    ],
    popular: false,
  },
]

export function MembershipPlans() {
  return (
    <section id="plans" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Membership"
          title="CHOOSE YOUR POWER LEVEL"
          description="Flexible plans designed for every fitness journey — from first steps to elite performance."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card
                  className={cn(
                    'relative h-full overflow-hidden group',
                    plan.popular &&
                      'border-red-500/50 shadow-[0_0_40px_rgba(239,68,68,0.15)] scale-[1.02] lg:scale-105'
                  )}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 px-4 py-1 bg-red-600 text-xs font-bold uppercase tracking-wider rounded-bl-xl">
                      Most Popular
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <CardHeader>
                    <plan.icon
                      className={cn(
                        'h-10 w-10 mb-2',
                        plan.popular ? 'text-red-500' : 'text-zinc-500'
                      )}
                    />
                    <CardTitle>{plan.name} Plan</CardTitle>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="font-display text-5xl text-white">{plan.price}</span>
                      <span className="text-zinc-500">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-zinc-300">
                          <Check className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={cn('w-full', plan.popular && 'neon-red')}
                      variant={plan.popular ? 'default' : 'outline'}
                      asChild
                    >
                      <a href="#contact">Get Started</a>
                    </Button>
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
