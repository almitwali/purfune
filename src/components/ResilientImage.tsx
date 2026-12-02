import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE4] via-[#E6E0D3] to-[#D9D0BE] p-6 text-center text-[#5C554C] ${className}`}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8F6B32]"
        >
          <rect
            x="13"
            y="4"
            width="10"
            height="6"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M15 10V13H21V10"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="8"
            y="13"
            width="20"
            height="19"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12 20H24"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
        </svg>
        <span className="font-display text-lg font-bold text-[#171412]">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-xs text-[#6B6359]">عطور أمين · دمياط</span>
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
    />
  );
}
