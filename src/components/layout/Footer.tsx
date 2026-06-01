import { Flame } from 'lucide-react'
import {
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  WhatsAppIcon,
} from '@/components/shared/SocialIcons'
import { NAV_LINKS, SOCIAL, GYM } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  const socialLinks = [
    { href: SOCIAL.instagram, label: 'Instagram', Icon: InstagramIcon },
    { href: SOCIAL.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
    { href: SOCIAL.facebook, label: 'Facebook', Icon: FacebookIcon },
    { href: SOCIAL.youtube, label: 'YouTube', Icon: YoutubeIcon },
  ]

  return (
    <footer className="relative border-t border-red-500/10 bg-black">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <Flame className="h-7 w-7 text-red-500" />
              <span className="font-display text-2xl tracking-[0.12em] text-white">
                FITGENIX
              </span>
            </a>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
              Mumbai&apos;s premier luxury fitness destination. Transform your body,
              elevate your mind, unleash your power.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg glass hover:border-red-500/40 hover:text-red-400 text-zinc-400 transition-all"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-red-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
              Plans
            </h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>Basic — ₹999/month</li>
              <li>Pro — ₹1,999/month</li>
              <li>Elite — ₹3,499/month</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>{GYM.phone}</li>
              <li>
                <a href={`mailto:${GYM.email}`} className="hover:text-red-400 transition-colors">
                  {GYM.email}
                </a>
              </li>
              <li>
                {GYM.address.line2} {GYM.address.line3}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-600">
          <p>© {year} FITGENIX. All rights reserved.</p>
          <p className="text-xs uppercase tracking-widest">
            Unleash Your Strongest Version
          </p>
        </div>
      </div>
    </footer>
  )
}
