'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Microscope } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'object-cover',
  containerClassName = 'relative w-full h-full',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${containerClassName} bg-gradient-to-br from-sage-green via-secondary-tint to-primary-tint flex flex-col items-center justify-center p-6 text-center`}
      >
        <div className="w-11 h-11 rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center text-forest-green mb-2">
          <Microscope className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-label text-xs font-medium text-deep-navy max-w-xs line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        referrerPolicy="no-referrer"
        className={className}
        onError={() => setHasError(true)}
      />
    </div>
  );
}
