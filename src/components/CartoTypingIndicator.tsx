import React from 'react';
import { CartoAvatar } from './CartoAvatar';

export const CartoTypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center gap-2 py-1 select-none animate-in fade-in duration-150">
      <CartoAvatar size="md" />

      {/* 3 Sparkling Diamond Stars from Reference Image 3 */}
      <div className="flex items-center gap-1.5 pl-0.5">
        {/* Diamond 1: Deep Navy */}
        <span
          className="inline-block text-[#0F172A] text-sm animate-bounce"
          style={{ animationDuration: '1s', animationDelay: '0ms' }}
        >
          ✦
        </span>

        {/* Diamond 2: Vibrant Magenta Pink */}
        <span
          className="inline-block text-[rgb(236,0,140)] text-sm animate-bounce"
          style={{ animationDuration: '1s', animationDelay: '200ms' }}
        >
          ✦
        </span>

        {/* Diamond 3: Bright Cyan */}
        <span
          className="inline-block text-[rgb(0,172,212)] text-sm animate-bounce"
          style={{ animationDuration: '1s', animationDelay: '400ms' }}
        >
          ✦
        </span>
      </div>
    </div>
  );
};
