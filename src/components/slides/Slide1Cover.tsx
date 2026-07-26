import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { BismillahCalligraphy, FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Heart, Sparkles, Volume2 } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

interface SlideProps {
  data: InvitationData;
  onOpenInvitation?: () => void;
  isOpened?: boolean;
}

export const Slide1Cover: React.FC<SlideProps> = ({ data, onOpenInvitation, isOpened = false }) => {
  const theme = getThemePreset(data.themePreset);
  const gradientClass = theme.coverGradient;

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${gradientClass} text-white`}
    >
      {/* Background Image with Slow Zoom (if coverPhotoUrl is provided) */}
      {data.coverPhotoUrl && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={data.coverPhotoUrl}
            alt="Couple Cover"
            className="w-full h-full object-cover object-top opacity-50 animate-slow-zoom filter brightness-95 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-blue-950/60 to-slate-900/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-slate-950/80" />
        </div>
      )}

      {/* Floating Sparkles & Floral Ornaments */}
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-200 opacity-80" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-200 opacity-80" />

      {/* Header Content */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 pt-2 space-y-2 max-w-xs shrink-0"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-xs font-medium text-blue-900 shadow-sm border border-white/60">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span className="tracking-wider uppercase text-[10px] font-semibold">{data.invitationTitle}</span>
        </div>

        <BismillahCalligraphy className="text-white drop-shadow-md py-0.5" />
      </motion.div>

      {/* Middle Couple Names Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        className="relative z-10 my-auto py-3 space-y-2 shrink-0"
      >
        <p className="text-xs uppercase tracking-widest text-sky-200 font-sans-body font-medium">The Wedding Of</p>

        <div className="space-y-0.5">
          <h1 className="text-3xl sm:text-4xl font-serif-heading font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-blue-200 drop-shadow-lg">
            {data.groom.nickname}
          </h1>
          <div className="flex items-center justify-center gap-2 text-sky-300">
            <span className="h-[1px] w-6 bg-sky-300/50" />
            <Heart className="w-3.5 h-3.5 text-sky-300 fill-sky-300/40 animate-pulse" />
            <span className="h-[1px] w-6 bg-sky-300/50" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif-heading font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-sky-100 drop-shadow-lg">
            {data.bride.nickname}
          </h1>
        </div>

        <p className="text-xs font-sans-body text-sky-100/90 tracking-wider">
          {data.akad.dayName}, {data.akad.dateString}
        </p>
      </motion.div>

      {/* Footer / Guest Badge & Button */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="relative z-10 space-y-3 w-full max-w-xs shrink-0 pt-2"
      >
        <div className="glass-panel p-3 rounded-2xl text-slate-800 shadow-xl border border-white/80">
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="text-sm font-bold text-blue-950 font-serif-heading mt-0.5 truncate">{data.guestName}</p>
        </div>

        {onOpenInvitation && (
          <button
            onClick={onOpenInvitation}
            className="w-full py-3 px-5 rounded-2xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium text-xs shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all transform active:scale-95 group"
          >
            <Volume2 className="w-4 h-4 text-sky-200 group-hover:scale-110 transition-transform" />
            <span>{isOpened ? "Lanjutkan Undangan" : "Buka Undangan"}</span>
          </button>
        )}
      </motion.div>
    </div>
  );
};
