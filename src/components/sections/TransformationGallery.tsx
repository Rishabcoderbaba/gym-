import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { OptimizedImage } from '@/components/shared/OptimizedImage'
import { IMAGES } from '@/lib/images'

function TransformCard({
  item,
}: {
  item: (typeof IMAGES.transformations)[number]
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="masonry-item group relative rounded-2xl overflow-hidden glass border border-red-500/10"
    >
      <div className="grid grid-cols-2 gap-1 bg-zinc-900">
        <div className="relative min-h-[220px] sm:min-h-[260px] overflow-hidden">
          <OptimizedImage
            src={item.before}
            alt={`${item.name} before transformation`}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-bold uppercase bg-black/80 text-white rounded">
            Before
          </span>
        </div>
        <div className="relative min-h-[220px] sm:min-h-[260px] overflow-hidden">
          <OptimizedImage
            src={item.after}
            alt={`${item.name} after transformation`}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-bold uppercase bg-red-600 text-white rounded">
            After
          </span>
        </div>
      </div>
      <div className="p-4 border-t border-red-500/10 bg-zinc-950/90">
        <div className="flex justify-between items-center">
          <div>
            <h4 className="font-semibold text-white">{item.name}</h4>
            <p className="text-xs text-red-400">{item.type}</p>
          </div>
          <span className="text-xs text-zinc-500">{item.duration}</span>
        </div>
      </div>
    </motion.div>
  )
}

export function TransformationGallery() {
  return (
    <section id="gallery" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950/50 to-black pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Transformations"
          title="REAL RESULTS. REAL PEOPLE."
          description="Witness the power of FITGENIX — every transformation tells a story of discipline and victory."
        />

        <div className="masonry">
          {IMAGES.transformations.map((item) => (
            <TransformCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
