import { useState } from 'react'
import { cn } from '@/lib/utils'
import { IMAGE_FALLBACK } from '@/lib/images'

type OptimizedImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string
}

export function OptimizedImage({
  className,
  src,
  fallbackSrc = IMAGE_FALLBACK,
  alt,
  loading = 'lazy',
  ...props
}: OptimizedImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        if (currentSrc !== fallbackSrc) setCurrentSrc(fallbackSrc)
      }}
      className={cn('opacity-100', className)}
    />
  )
}
