import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { DoaCalligraphy, FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Heart, Sparkles } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide10Doa: React.FC<{ data: InvitationData }> = ({ data }) => {
  const { doaText } = data;
  const theme = getThemePreset(data.themePreset);

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="bl" className="bottom-2 left-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="br" className="bottom-2 right-2 w-20 h-20 text-sky-400 opacity-70" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 shrink-0"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>Doa Untuk Kedua Mempelai</span>
        </span>
      </motion.div>

      {/* Main Doa Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto glass-panel p-5 rounded-3xl shadow-xl border border-white max-w-sm space-y-3 w-full shrink-0 my-2"
      >
        <DoaCalligraphy className="text-blue-950 py-1" />

        <div className="space-y-1.5 border-t border-blue-200/60 pt-2.5">
          <p className="text-[11px] italic font-serif-heading font-semibold text-blue-800 leading-relaxed">
            &quot;{doaText.transliteration}&quot;
          </p>
          <p className="text-[11px] text-slate-600 font-sans-body leading-relaxed">
            {doaText.translation}
          </p>
        </div>
      </motion.div>

      {/* Signature & Heart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-2 flex items-center justify-center gap-1.5 text-xs text-blue-900 font-serif-heading font-semibold shrink-0"
      >
        <span>{data.groom.nickname}</span>
        <Heart className="w-3.5 h-3.5 text-blue-600 fill-blue-600/40 animate-pulse" />
        <span>{data.bride.nickname}</span>
      </motion.div>
    </div>
  );
};
