import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { BismillahCalligraphy, FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { BookOpen } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide2Salam: React.FC<{ data: InvitationData }> = ({ data }) => {
  const theme = getThemePreset(data.themePreset);

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-400 opacity-60" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-400 opacity-60" />

      {/* Top Bismillah */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 space-y-1.5 shrink-0"
      >
        <BismillahCalligraphy className="text-blue-950 py-0.5" />
        <h2 className="text-sm font-bold text-blue-900 font-serif-heading tracking-wide">
          Assalamu&apos;alaikum Warahmatullahi Wabarakatuh
        </h2>
      </motion.div>

      {/* Card Content - Quran Verse & Intro */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto glass-panel p-4 rounded-3xl shadow-xl border border-white max-w-sm space-y-3 w-full shrink-0"
      >
        <div className="flex items-center justify-center gap-1.5 text-blue-700 font-semibold text-[11px] uppercase tracking-widest">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{data.quranVerse.surahName}: {data.quranVerse.ayahNumber}</span>
        </div>

        {/* Arabic Verse */}
        <p className="font-arabic text-lg sm:text-xl text-blue-950 font-bold leading-loose text-center py-1">
          {data.quranVerse.arabicText}
        </p>

        {/* Transliteration & Indonesian Translation */}
        <div className="space-y-1.5 border-t border-blue-200/60 pt-2.5">
          <p className="text-[10px] italic font-serif-heading text-blue-800 leading-relaxed">
            &quot;{data.quranVerse.transliteration}&quot;
          </p>
          <p className="text-[11px] text-slate-600 font-sans-body leading-relaxed">
            {data.quranVerse.translationId}
          </p>
        </div>
      </motion.div>

      {/* Intro Text */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-2 text-[11px] text-slate-600 font-sans-body max-w-xs leading-relaxed shrink-0"
      >
        Maha Suci Allah SWT yang telah menciptakan makhluk-Nya berpasang-pasangan.
        Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan syukuran pernikahan putra-putri kami.
      </motion.div>
    </div>
  );
};
