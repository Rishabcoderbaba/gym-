import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ScrollReveal } from '@/components/shared/ScrollReveal'
import { Button } from '@/components/ui/button'
import { GYM, MAP_EMBED_URL } from '@/lib/constants'

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="START YOUR TRANSFORMATION"
          description="Reach out today — our team will get you on the path to your strongest version."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6 flex gap-4 items-start hover:border-red-500/30 transition-colors">
                <div className="p-3 rounded-xl bg-red-500/10">
                  <Phone className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Phone</h4>
                  <a
                    href={`tel:${GYM.phoneRaw}`}
                    className="text-zinc-400 hover:text-red-400 transition-colors"
                  >
                    {GYM.phone}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex gap-4 items-start hover:border-red-500/30 transition-colors">
                <div className="p-3 rounded-xl bg-red-500/10">
                  <Mail className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <a
                    href={`mailto:${GYM.email}`}
                    className="text-zinc-400 hover:text-red-400 transition-colors"
                  >
                    {GYM.email}
                  </a>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex gap-4 items-start hover:border-red-500/30 transition-colors">
                <div className="p-3 rounded-xl bg-red-500/10">
                  <MapPin className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Address</h4>
                  <p className="text-zinc-400 leading-relaxed">
                    {GYM.name} Gym,
                    <br />
                    {GYM.address.line2}
                    <br />
                    {GYM.address.line3}
                    <br />
                    {GYM.address.line4}
                  </p>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 flex gap-4 items-start">
                <div className="p-3 rounded-xl bg-red-500/10">
                  <Clock className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Gym Timings</h4>
                  <p className="text-zinc-400 text-sm">{GYM.timings}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center"
              >
                <div className="h-16 w-16 rounded-full bg-red-500/20 flex items-center justify-center mb-4">
                  <Send className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="font-display text-3xl text-white tracking-wide">
                  MESSAGE SENT!
                </h3>
                <p className="mt-2 text-zinc-400">
                  We&apos;ll contact you within 24 hours. Get ready to transform.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full rounded-lg bg-black/50 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded-lg bg-black/50 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-colors"
                      placeholder="+91"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-lg bg-black/50 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-colors"
                    placeholder="you@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="plan" className="block text-sm font-medium text-zinc-400 mb-2">
                    Interested Plan
                  </label>
                  <select
                    id="plan"
                    name="plan"
                    className="w-full rounded-lg bg-black/50 border border-zinc-800 px-4 py-3 text-white focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-colors"
                  >
                    <option value="basic">Basic — ₹999/month</option>
                    <option value="pro">Pro — ₹1,999/month</option>
                    <option value="elite">Elite — ₹3,499/month</option>
                    <option value="trial">Free Trial</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-lg bg-black/50 border border-zinc-800 px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30 transition-colors resize-none"
                    placeholder="Tell us about your fitness goals..."
                  />
                </div>
                <Button type="submit" size="lg" className="w-full neon-red">
                  <Send className="h-4 w-4" />
                  Send Message
                </Button>
              </form>
            )}
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-16" preserveVisibility>
          <div className="glass rounded-2xl overflow-hidden h-[400px] sm:h-[450px] bg-zinc-900">
            <iframe
              title="FITGENIX Gym Location — Vile Parle East, Mumbai"
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full opacity-100"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
