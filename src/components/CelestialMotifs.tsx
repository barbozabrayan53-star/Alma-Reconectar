import React, { useState } from 'react';

export function ButterflyMotif({
  className = 'w-8 h-8',
  strokeWidth = 1.4,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 18C27 10 14 7 10 15C6 23 15 32 27 33C17 36 12 45 17 51C22 57 30 50 32 41"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 18C37 10 50 7 54 15C58 23 49 32 37 33C47 36 52 45 47 51C42 57 34 50 32 41"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 14V46"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M32 14C30 10 27 9 25 10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d="M32 14C34 10 37 9 39 10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <circle cx="21" cy="21" r="1.7" fill="currentColor" opacity="0.65" />
      <circle cx="43" cy="21" r="1.7" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

export function StarMotif({
  className = 'w-4 h-4',
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SunMoonMotif({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M27.5 16.2C24.4 17.3 22.2 20.3 22.2 23.8C22.2 27.3 24.4 30.3 27.5 31.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M24 5V9M24 39V43M5 24H9M39 24H43" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M10.6 10.6L13.4 13.4M34.6 34.6L37.4 37.4M37.4 10.6L34.6 13.4M13.4 34.6L10.6 37.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#00483F] via-[#351047] to-[#6633A6] p-6 text-center text-[#F8F5FA] ${className}`}
      >
        <ButterflyMotif className="h-12 w-12 text-[#E5D4F4] opacity-80" />
        <p className="mt-3 font-serif text-lg tracking-wide text-[#E5D4F4]">
          {fallbackTitle}
        </p>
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
