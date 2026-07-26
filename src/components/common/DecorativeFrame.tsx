import React from 'react';

interface DecorativeFrameProps {
  frameStyle?: 'islamic-gold' | 'islamic-arch' | 'islamic-geometric' | 'islamic-calligraphy' | 'none';
  children: React.ReactNode;
  className?: string;
  themePreset?: string;
}

export const DecorativeFrame: React.FC<DecorativeFrameProps> = ({
  frameStyle = 'islamic-gold',
  children,
  className = '',
  themePreset = 'royal-blue',
}) => {
  if (frameStyle === 'none') {
    return <div className={`relative w-full h-full ${className}`}>{children}</div>;
  }

  let borderColor = 'border-amber-400/70';
  let glowColor = 'shadow-amber-500/20';
  let accentColor = 'text-amber-400';

  if (themePreset === 'emerald-gold') {
    borderColor = 'border-emerald-500/70';
    glowColor = 'shadow-emerald-500/20';
    accentColor = 'text-emerald-400';
  } else if (themePreset === 'rose-gold') {
    borderColor = 'border-rose-400/70';
    glowColor = 'shadow-rose-400/20';
    accentColor = 'text-rose-400';
  } else if (themePreset === 'navy-dark' || themePreset === 'luxury-dark') {
    borderColor = 'border-amber-300/80';
    glowColor = 'shadow-amber-400/30';
    accentColor = 'text-amber-300';
  }

  return (
    <div className={`relative w-full h-full overflow-hidden flex flex-col p-4 sm:p-5 ${className}`}>
      {/* 1. Islamic Gold Ornament (Kubah & Bulan Sabit) */}
      {frameStyle === 'islamic-gold' && (
        <div className={`absolute inset-2 border-2 ${borderColor} rounded-2xl pointer-events-none z-10 flex flex-col justify-between p-1.5 shadow-lg ${glowColor}`}>
          <div className="flex justify-between items-center w-full">
            <span className={`text-xl ${accentColor} font-serif font-bold`}>☪</span>
            <div className={`w-20 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-80 ${accentColor}`} />
            <span className={`text-xl ${accentColor} font-serif font-bold`}>☪</span>
          </div>
          <div className="flex justify-between items-center w-full">
            <span className={`text-xl ${accentColor} font-serif font-bold`}>✧</span>
            <div className={`w-20 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-80 ${accentColor}`} />
            <span className={`text-xl ${accentColor} font-serif font-bold`}>✧</span>
          </div>
        </div>
      )}

      {/* 2. Islamic Arch (Lengkungan Mihrab Madinah) */}
      {frameStyle === 'islamic-arch' && (
        <div className={`absolute inset-2 border-2 border-t-4 ${borderColor} rounded-t-[4rem] rounded-b-2xl pointer-events-none z-10 p-2 shadow-xl ${glowColor}`}>
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-serif tracking-widest opacity-80 uppercase">
            ✦ BISMILLAH ✦
          </div>
        </div>
      )}

      {/* 3. Islamic Geometric (Pola Arabesque) */}
      {frameStyle === 'islamic-geometric' && (
        <div className={`absolute inset-2 border-2 border-dashed ${borderColor} rounded-xl pointer-events-none z-10 p-2`}>
          <div className="absolute top-1 left-1 text-sm">❖</div>
          <div className="absolute top-1 right-1 text-sm">❖</div>
          <div className="absolute bottom-1 left-1 text-sm">❖</div>
          <div className="absolute bottom-1 right-1 text-sm">❖</div>
        </div>
      )}

      {/* 4. Islamic Calligraphy (Bingkai Kaligrafi Barokah) */}
      {frameStyle === 'islamic-calligraphy' && (
        <div className={`absolute inset-2 border-4 double ${borderColor} rounded-2xl pointer-events-none z-10 p-2 shadow-2xl ${glowColor}`}>
          <div className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-serif tracking-widest opacity-90">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        </div>
      )}

      {/* Content Container */}
      <div className="relative z-20 flex-1 flex flex-col h-full overflow-y-auto">
        {children}
      </div>
    </div>
  );
};
