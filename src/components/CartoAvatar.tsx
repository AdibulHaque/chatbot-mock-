import React from 'react';

interface CartoAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const CartoAvatar: React.FC<CartoAvatarProps> = ({ size = 'md', className = '' }) => {
  const sizeMap = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-10 h-10',
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 rounded-full select-none ${sizeMap[size]} ${className}`}
      aria-label="Carto Assistant"
    >
      <img
        src="/assets/aistudio/cartologo_c913e7ea.png"
        alt="Carto Logo"
        className="w-full h-full object-contain"
        onError={(e) => {
          // Fallback to inline SVG of Carto logo (magenta 'C' with 3 cyan dots)
          const target = e.currentTarget;
          target.style.display = 'none';
        }}
      />
    </div>
  );
};
