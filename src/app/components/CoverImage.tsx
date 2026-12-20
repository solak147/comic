'use client'

import Image from 'next/image'
import { useState } from 'react'

type Props = {
  src: string
  alt: string
  sizes: string
  preload?: boolean
  className?: string
}

export default function CoverImage({ src, alt, sizes, preload = false, className = 'object-cover' }: Props) {
  const [imageSrc, setImageSrc] = useState(src)

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setImageSrc('/placeholder-cover.svg')}
    />
  )
}
