import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  light?: boolean;
  eager?: boolean;
}

export default function Logo({ className = "", light = false, eager = false }: LogoProps) {
  const [imgSrc, setImgSrc] = useState("/Logo-sans-fond.webp");
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <span className={`font-serif tracking-[0.25em] text-sm md:text-md lg:text-lg font-semibold transition-colors ${light ? 'text-white' : 'text-primary'}`}>
          SHOST
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-start aspect-[240/254] ${className}`}>
      <img 
        src={imgSrc} 
        alt="SHOST – Conciergerie Airbnb Grenoble" 
        width={240}
        height={254}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="w-full h-full object-contain object-left transition-all duration-300"
        style={{
          aspectRatio: '240 / 254',
          filter: light ? 'brightness(0) invert(1) drop-shadow(0 2px 4px rgba(0,0,0,0.3))' : 'brightness(0)',
        }}
        referrerPolicy="no-referrer"
        onError={() => {
          if (imgSrc === "/Logo-sans-fond.webp") {
            setImgSrc("/Logo-sans-fond.png");
          } else {
            setHasError(true);
          }
        }}
      />
    </div>
  );
}
