import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelryImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function JewelryImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: JewelryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFA] via-[#EDF5F5] to-[#E2EEEE] text-[#5A6565] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 flex items-center justify-center border border-[#D4AF37]/40 bg-white/80 mb-3">
          <Gem className="w-5 h-5 text-[#0ABAB5]" strokeWidth={1.5} />
        </div>
        <span className="font-serif text-sm text-[#1E2424] leading-snug max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
