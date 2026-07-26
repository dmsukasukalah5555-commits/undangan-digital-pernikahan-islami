import React from 'react';

export const BismillahCalligraphy: React.FC<{ className?: string }> = ({ className = "w-48 h-12 text-blue-900" }) => (
  <div className={`flex justify-center items-center select-none ${className}`}>
    <div className="text-center font-arabic text-2xl md:text-3xl text-blue-950 font-bold tracking-widest leading-loose">
      بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
    </div>
  </div>
);

export const DoaCalligraphy: React.FC<{ className?: string }> = ({ className = "text-blue-950" }) => (
  <div className={`text-center font-arabic text-2xl md:text-3xl font-bold leading-relaxed ${className}`}>
    بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
  </div>
);

export const MosqueIcon: React.FC<{ className?: string }> = ({ className = "w-10 h-10 text-blue-700" }) => (
  <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 6L33.2 10.2L37 7.8L35.2 12L39.4 13.2L35.2 14.4L37 18.6L33.2 16.2L32 20.4L30.8 16.2L27 18.6L28.8 14.4L24.6 13.2L28.8 12L27 7.8L30.8 10.2L32 6Z" fill="currentColor" opacity="0.9" />
    <path d="M32 18C23.2 18 16 25.2 16 34V58H48V34C48 25.2 40.8 18 32 18Z" fill="currentColor" opacity="0.2" />
    <path d="M32 22C25.4 22 20 27.4 20 34V58H44V34C44 27.4 38.6 22 32 22Z" fill="currentColor" opacity="0.35" />
    <path d="M32 30C28.7 30 26 32.7 26 36V58H38V36C38 32.7 35.3 30 32 30Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 36V58H16V36C16 33.8 14.2 32 12 32C9.8 32 8 33.8 8 36V58H12Z" fill="currentColor" opacity="0.5" />
    <path d="M52 36V58H56V36C56 33.8 54.2 32 52 32C49.8 32 48 33.8 48 36V58H52Z" fill="currentColor" opacity="0.5" />
    <line x1="6" y1="58" x2="58" y2="58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const IslamicGeometricCorner: React.FC<{ position?: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({ position = 'tl', className = "w-16 h-16 text-blue-400 opacity-40" }) => {
  const rotation = {
    tl: 'rotate-0',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  }[position];

  return (
    <div className={`absolute pointer-events-none ${rotation} ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path d="M0 0H100V20H20V100H0V0Z" fill="currentColor" opacity="0.25" />
        <path d="M10 10H80V16H16V80H10V10Z" fill="currentColor" opacity="0.4" />
        <circle cx="25" cy="25" r="4" fill="currentColor" />
        <path d="M35 10L10 35M55 10L10 55M75 10L10 75" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      </svg>
    </div>
  );
};

export const FloralCornerOrnament: React.FC<{ position?: 'tl' | 'tr' | 'bl' | 'br'; className?: string }> = ({ position = 'tl', className = "w-28 h-28 opacity-90" }) => {
  const transform = {
    tl: 'scale-1',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  }[position];

  return (
    <div className={`absolute pointer-events-none ${className}`} style={{ transform }}>
      <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Soft Hydraenga & Lily petals */}
        <g opacity="0.85">
          <ellipse cx="40" cy="40" rx="35" ry="18" fill="#E0F2FE" transform="rotate(-30 40 40)" />
          <ellipse cx="60" cy="30" rx="28" ry="14" fill="#93C5FD" transform="rotate(-10 60 30)" opacity="0.8" />
          <ellipse cx="30" cy="60" rx="30" ry="15" fill="#BFDBFE" transform="rotate(-50 30 60)" opacity="0.8" />
          {/* Peony / Orchid center */}
          <circle cx="45" cy="45" r="12" fill="#1E3A8A" opacity="0.15" />
          <circle cx="45" cy="45" r="6" fill="#3B82F6" opacity="0.4" />
          {/* Leaves */}
          <path d="M10 90C40 85 70 60 90 20C70 40 45 70 10 90Z" fill="#0D9488" opacity="0.35" />
          <path d="M20 110C60 100 100 70 120 10C95 45 60 85 20 110Z" fill="#14B8A6" opacity="0.25" />
          {/* Stem dots */}
          <circle cx="80" cy="80" r="3" fill="#60A5FA" />
          <circle cx="95" cy="65" r="2" fill="#93C5FD" />
          <circle cx="65" cy="95" r="2.5" fill="#3B82F6" />
        </g>
      </svg>
    </div>
  );
};

export const FloatingParticles: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute top-1/4 left-1/6 w-2 h-2 rounded-full bg-blue-300/40 animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute top-1/2 right-1/5 w-3 h-3 rounded-full bg-sky-200/50 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute bottom-1/3 left-1/4 w-2 h-2 rounded-full bg-blue-400/30 animate-float" style={{ animationDelay: '4s' }} />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-indigo-200/60 animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute bottom-1/4 right-1/6 w-2.5 h-2.5 rounded-full bg-cyan-200/40 animate-float" style={{ animationDelay: '3s' }} />
    </div>
  );
};
