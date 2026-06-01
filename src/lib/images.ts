/** Reliable Unsplash URLs (images.unsplash.com + ixlib) for consistent loading */
const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${w}&q=85`

export const IMAGES = {
  hero: u('photo-1534438327276-14e5300c3a48', 2070),
  about: u('photo-1571902943202-507ec2618e8f', 1975),
  facilities: {
    cardio: u('photo-1517836357463-d25dfeac3438', 800),
    strength: u('photo-1583454110551-21f2f2affaab', 800),
    functional: u('photo-1518611012118-696072aa579a', 800),
    personal: u('photo-1571019614242-c5c5dee9f50c', 800),
    nutrition: u('photo-1490645935967-10de6ba17061', 800),
    locker: u('photo-1540497077202-7c8a3999166f', 800),
  },
  transformations: [
    {
      name: 'Rahul S.',
      duration: '12 weeks',
      type: 'Fat Loss',
      before: u('photo-1581009146145-b5ef050c1493', 600),
      after: u('photo-1507003211169-0a1dd7228f2d', 600),
    },
    {
      name: 'Priya M.',
      duration: '16 weeks',
      type: 'Muscle Tone',
      before: u('photo-1438761681033-6461ffad8d80', 600),
      after: u('photo-1544005313-94ddf0286df2', 600),
    },
    {
      name: 'Arjun K.',
      duration: '20 weeks',
      type: 'Strength',
      before: u('photo-1506794778202-cad84cf45f1d', 600),
      after: u('photo-1560250097-0b93528c311a', 600),
    },
    {
      name: 'Sneha R.',
      duration: '14 weeks',
      type: 'Body Recomp',
      before: u('photo-1494790108377-be9c29b29330', 600),
      after: u('photo-1534528741775-53994a69daeb', 600),
    },
    {
      name: 'Vikram P.',
      duration: '24 weeks',
      type: 'Elite Physique',
      before: u('photo-1472099645785-5658abf4ff4e', 600),
      after: u('photo-1519085360753-af0119f7cbe7', 600),
    },
    {
      name: 'Ananya D.',
      duration: '10 weeks',
      type: 'Wellness',
      before: u('photo-1531746020798-e6953c6e8e04', 600),
      after: u('photo-1529626455594-4ff0802cfb7d', 600),
    },
  ],
  testimonials: [
    u('photo-1507003211169-0a1dd7228f2d', 150),
    u('photo-1494790108377-be9c29b29330', 150),
    u('photo-1500648767791-00dcc994a43e', 150),
    u('photo-1534528741775-53994a69daeb', 150),
  ],
} as const

/** Fallback if primary CDN fails */
export const IMAGE_FALLBACK = 'https://picsum.photos/seed/fitgenix/800/600'
