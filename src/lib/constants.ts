export const GYM = {
  name: 'FITGENIX',
  phone: '+91 98765 43210',
  phoneRaw: '919876543210',
  email: 'contact@fitgenix.com',
  address: {
    line1: 'FITGENIX Gym,',
    line2: 'Vile Parle East,',
    line3: 'Mumbai, Maharashtra,',
    line4: 'India',
  },
  whatsappMessage: encodeURIComponent(
    'Hi FITGENIX! I would like to know more about membership and book a free trial.'
  ),
  timings: 'Mon–Sat: 5:00 AM – 11:00 PM | Sun: 6:00 AM – 9:00 PM',
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Plans', href: '#plans' },
  { label: 'About', href: '#about' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Transformations', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
] as const

export const SOCIAL = {
  instagram: 'https://instagram.com',
  whatsapp: `https://wa.me/919876543210?text=${GYM.whatsappMessage}`,
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
} as const

export const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15078.8!2d72.8426!3d19.0997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f40d03820!2sVile%20Parle%20East%2C%20Mumbai%2C%20Maharashtra%20400057!5e0!3m2!1sen!2sin!4v1717200000000!5m2!1sen!2sin'
