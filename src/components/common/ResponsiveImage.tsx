import { Fragment } from 'react'
import { cn } from '@/lib/cn'

interface ResponsiveImageProps {
  src: string
  avifSrc?: string
  webpSrc?: string
  sources?: ReadonlyArray<{ media: string; avifSrc: string; webpSrc: string }>
  alt: string
  width: number
  height: number
  sizes?: string
  loading?: 'eager' | 'lazy'
  decoding?: 'async' | 'sync' | 'auto'
  fetchPriority?: 'high' | 'low' | 'auto'
  className?: string
  imgClassName?: string
}

export function ResponsiveImage({
  src,
  avifSrc,
  webpSrc,
  sources,
  alt,
  width,
  height,
  sizes,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  className,
  imgClassName,
}: ResponsiveImageProps) {
  return (
    <picture className={cn('block overflow-hidden rounded-[2px]', className)}>
      {sources?.map(({ media, avifSrc, webpSrc }) => (
        <Fragment key={media}>
          <source media={media} srcSet={avifSrc} type="image/avif" />
          <source media={media} srcSet={webpSrc} type="image/webp" />
        </Fragment>
      ))}
      {avifSrc && <source srcSet={avifSrc} sizes={sizes} type="image/avif" />}
      {webpSrc && <source srcSet={webpSrc} sizes={sizes} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={cn('h-auto w-full object-cover', imgClassName)}
      />
    </picture>
  )
}
