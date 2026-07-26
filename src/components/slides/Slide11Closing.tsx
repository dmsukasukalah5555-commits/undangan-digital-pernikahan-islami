import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Heart, Sparkles } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide11Closing: React.FC<{ data: InvitationData }> = ({ data }) => {
  const theme = getThemePreset(data.themePreset);

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.coverGradient} text-white`}
    >
      {/* Background Image */}
      {data.coverPhotoUrl && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={data.coverPhotoUrl}
            alt="Closing Couple Background"
            className="w-full h-full object-cover object-top opacity-40 filter contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-blue-950/80 to-slate-900/60" />
        </div>
      )}

      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-200 opacity-80" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-200 opacity-80" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 shrink-0"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Ungkapan Terima Kasih</span>
        </span>
      </motion.div>

      {/* Closing Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto glass-panel p-5 rounded-3xl shadow-2xl border border-white/80 max-w-sm space-y-3 text-slate-800 shrink-0 my-2"
      >
        <h3 className="text-lg font-serif-heading font-bold text-blue-950">
          Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </h3>

        <p className="text-[11px] font-sans-body leading-relaxed text-slate-700">
          {data.closingMessage}
        </p>

        <div className="pt-2 border-t border-blue-200/60 space-y-1">
          <p className="text-[9px] uppercase tracking-widest text-blue-800 font-semibold">Kami Yang Berbahagia</p>
          <div className="text-lg font-serif-heading font-bold text-blue-950 flex items-center justify-center gap-2">
            <span>{data.groom.nickname}</span>
            <Heart className="w-3.5 h-3.5 text-blue-600 fill-blue-600/50 animate-pulse" />
            <span>{data.bride.nickname}</span>
          </div>
          <p className="text-[10px] text-slate-600 font-medium">Beserta Seluruh Keluarga Besar Kedua Mempelai</p>
        </div>
      </motion.div>

      {/* Footer Branding / Credit */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-1 text-[9px] text-sky-200/80 font-sans-body tracking-wider shrink-0"
      >
        Undangan Digital Pernikahan Islami 9:16 Studio
      </motion.div>
    </div>
  );
};
