import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface BoutiqueImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function BoutiqueImage({ src, alt, className = '', fallbackLabel }: BoutiqueImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-surface-container to-accent-container text-primary p-6 text-center ${className}`}
      >
        <Sparkles className="w-6 h-6 text-accent mb-2" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-headline text-lg text-primary leading-snug">
          {fallbackLabel ?? 'Vastra Mahal'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
