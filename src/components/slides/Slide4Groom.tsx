import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Instagram, Sparkles } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide4Groom: React.FC<{ data: InvitationData }> = ({ data }) => {
  const { groom } = data;
  const theme = getThemePreset(data.themePreset);

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="bl" className="bottom-2 left-2 w-20 h-20 text-sky-400 opacity-70" />

      {/* Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 shrink-0"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>Mempelai Pria</span>
        </span>
      </motion.div>

      {/* Photo Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto flex flex-col items-center space-y-3 shrink-0"
      >
        <div className="relative w-36 h-48 sm:w-44 sm:h-56 rounded-t-full rounded-b-3xl overflow-hidden p-1.5 glass-panel shadow-2xl border-2 border-white">
          <img
            src={groom.photoUrl}
            alt={groom.fullName}
            className="w-full h-full object-cover rounded-t-full rounded-b-2xl filter contrast-105"
          />
        </div>

        {/* Groom Name & Info */}
        <div className="space-y-1 max-w-xs">
          <h2 className="text-xl sm:text-2xl font-serif-heading font-bold text-blue-950 tracking-wide">
            {groom.fullName}
          </h2>
          <p className="text-[11px] text-blue-800 font-semibold tracking-widest uppercase font-sans-body">
            ({groom.nickname})
          </p>
          <div className="pt-0.5 text-[11px] text-slate-600 font-sans-body space-y-0.5">
            <p className="italic text-slate-500">{groom.childNumber}</p>
            <p className="font-semibold text-blue-900">{groom.fatherName}</p>
            <p className="font-semibold text-blue-900">&amp; {groom.motherName}</p>
          </div>
        </div>
      </motion.div>

      {/* Social / Instagram */}
      {groom.instagram && groom.instagram.trim() !== '' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 pt-2 shrink-0"
        >
          <a
            href={`https://instagram.com/${groom.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl glass-panel text-[11px] font-medium text-blue-900 shadow-md hover:bg-white transition-all"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-600" />
            <span>{groom.instagram}</span>
          </a>
        </motion.div>
      )}
    </div>
  );
};
