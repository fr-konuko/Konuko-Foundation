'use client'

import Image from 'next/image'
import { useState } from 'react'

type FounderPortraitProps = {
  name: string
  photoUrl?: string
  sizes?: string
}

export function FounderPortrait({ name, photoUrl, sizes = '(max-width: 600px) calc(100vw - 40px), (max-width: 900px) 45vw, 380px' }: FounderPortraitProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const showPhoto = Boolean(photoUrl && failedUrl !== photoUrl)
  const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()

  return (
    <div className="founder-portrait" role={showPhoto ? undefined : 'img'} aria-label={showPhoto ? undefined : `Portrait placeholder for ${name}`}>
      <span className="founder-initials" aria-hidden="true">{initials}</span>
      {showPhoto && photoUrl && (
        <Image
          src={photoUrl}
          alt={name}
          fill
          sizes={sizes}
          style={{ objectPosition: '50% 35%' }}
          onError={() => setFailedUrl(photoUrl)}
        />
      )}
    </div>
  )
}
