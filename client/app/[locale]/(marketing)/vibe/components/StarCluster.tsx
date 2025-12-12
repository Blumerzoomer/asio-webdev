import React from 'react';
import Image from 'next/image';

interface StarClusterProps {
  children: React.ReactNode;
  className?: string;
}

export function StarCluster({ children, className = '' }: StarClusterProps) {
  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Large star - left side, vertically centered */}
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-0"
        style={{
          opacity: 0.9,
          filter: 'blur(2px) drop-shadow(0 0 8px rgba(209, 125, 255, 0.5))',
        }}
      >
        <div 
          className="relative"
          style={{
            width: '36px',
            height: '36px',
            background: 'radial-gradient(circle, #D17DFF 0%, #6738FF 100%)',
          }}
        >
          <Image 
            src="/images/vibe/big-start.svg" 
            alt="" 
            width={36} 
            height={36}
            className="mix-blend-multiply"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
      </div>

      {/* Medium star - top-right, slightly above */}
      <div 
        className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/2 z-0"
        style={{
          opacity: 0.9,
          filter: 'blur(1.5px) drop-shadow(0 0 6px rgba(209, 125, 255, 0.5))',
        }}
      >
        <div 
          className="relative"
          style={{
            width: '20px',
            height: '20px',
            background: 'radial-gradient(circle, #D17DFF 0%, #6738FF 100%)',
          }}
        >
          <Image 
            src="/images/vibe/medium-star.svg" 
            alt="" 
            width={20} 
            height={20}
            className="mix-blend-multiply"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
      </div>

      {/* Small star - bottom-center */}
      <div 
        className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 z-0"
        style={{
          opacity: 0.9,
          filter: 'blur(1px) drop-shadow(0 0 4px rgba(209, 125, 255, 0.5))',
        }}
      >
        <div 
          className="relative"
          style={{
            width: '11px',
            height: '11px',
            background: 'radial-gradient(circle, #D17DFF 0%, #6738FF 100%)',
          }}
        >
          <Image 
            src="/images/vibe/small-star.svg" 
            alt="" 
            width={11} 
            height={11}
            className="mix-blend-multiply"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
      </div>

      {/* Avatar/Children - in front */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

