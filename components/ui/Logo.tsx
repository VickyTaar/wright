'use client';

import { useState } from 'react';

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
  textClassName?: string;
}

export default function Logo({
  size = 28,
  showText = true,
  className = '',
  textClassName = 'text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0A]',
}: LogoProps) {
  const [src, setSrc] = useState('https://barbon.tech/logo.png');

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <img
        src={src}
        alt="Barbon Insurance Technologies"
        width={size}
        height={size}
        onError={() => {
          if (src !== '/logo.png') {
            setSrc('/logo.png');
          }
        }}
        className="object-contain shrink-0"
        style={{ width: size, height: size }}
      />
      {showText && (
        <span className={textClassName}>
          Barbon
        </span>
      )}
    </div>
  );
}
