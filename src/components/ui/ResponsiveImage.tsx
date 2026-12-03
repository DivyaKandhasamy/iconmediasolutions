import type { ImgHTMLAttributes } from 'react'

/** An image that exists in several widths, e.g. base "/images/hero/wedding" + widths [1280,1920,2560,3840]
 *  -> /images/hero/wedding-1280.webp, wedding-1920.webp ... The browser picks the right one. */
export interface ResponsiveSource {
  base: string
  widths: number[]
}

export interface SingleImageSource {
  src: string
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'alt'> & {
  source: ResponsiveSource | SingleImageSource
  alt: string
  /** true = load immediately at high priority (use for the first hero image only) */
  priority?: boolean
}

export function ResponsiveImage({ source, priority = false, sizes = '100vw', alt, ...rest }: Props) {
  const isResponsive = 'base' in source
  const sorted = isResponsive ? [...source.widths].sort((a, b) => a - b) : []
  const srcSet = isResponsive ? sorted.map((w) => `${source.base}-${w}.webp ${w}w`).join(', ') : undefined
  const fallback = isResponsive ? `${source.base}-${sorted[Math.min(1, sorted.length - 1)]}.webp` : source.src
  return (
    <img
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      decoding="async"
      loading="eager"
      fetchPriority={priority ? 'high' : 'low'}
      {...rest}
    />
  )
}
