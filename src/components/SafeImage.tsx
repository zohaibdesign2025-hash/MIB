import React, { useState } from 'react';

interface SafeImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || '');
  const [failed, setFailed] = useState(!src && !fallbackSrc);

  if (failed || !currentSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[var(--mib-sunk)] text-[var(--mib-muted)] p-4 text-center select-none ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Mums in Bahrain'}
      >
        <svg
          viewBox="0 0 64 48"
          className="w-10 h-8 mb-2 opacity-60"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="6" y="8" width="52" height="32" rx="4" />
          <circle cx="20" cy="20" r="4" fill="#a3cd39" stroke="none" />
          <path d="M10 34l13-11 10 8 9-7 12 10" stroke="#cd0f41" />
        </svg>
        {fallbackLabel && (
          <span className="text-xs font-medium text-[var(--mib-ink-2)] line-clamp-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
};
