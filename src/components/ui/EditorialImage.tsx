import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  priority = false,
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#231f1a] via-[#171713] to-[#2e2017] border border-[#B58A4B]/20 p-8 text-center ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#B58A4B]/60"
        >
          <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1" />
          <path d="M18 8V28M8 18H28" stroke="currentColor" strokeWidth="0.75" />
        </svg>
        <span className="font-serif text-lg text-[#E6D8BB]/80">
          {fallbackTitle ?? 'Casa Boêmia'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
