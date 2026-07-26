import React from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Clock, MapPin, Sparkles, Utensils, Heart } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide6Resepsi: React.FC<{ data: InvitationData }> = ({ data }) => {
  const { resepsi } = data;
  const theme = getThemePreset(data.themePreset);
  const fullAddress = [resepsi.address, resepsi.city].filter(Boolean).join(', ');

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-400 opacity-80" />
      <FloralCornerOrnament position="br" className="bottom-2 right-2 w-20 h-20 text-sky-400 opacity-80" />

      {/* Header Icon */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 flex flex-col items-center space-y-1.5 shrink-0"
      >
        <div className="p-2.5 rounded-2xl glass-panel shadow-md text-blue-800">
          <Utensils className="w-7 h-7 text-blue-700" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>{resepsi.title}</span>
        </span>
      </motion.div>

      {/* Event Details Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto glass-panel p-4 rounded-3xl shadow-xl border border-white max-w-sm space-y-3 w-full shrink-0"
      >
        <div className="space-y-0.5">
          <p className="text-[11px] uppercase tracking-widest text-blue-700 font-semibold">{resepsi.dayName}</p>
          <h2 className="text-2xl font-serif-heading font-bold text-blue-950">{resepsi.dateString}</h2>
        </div>

        <div className="grid grid-cols-2 gap-2 text-left pt-2 border-t border-blue-200/60">
          <div className="flex items-start gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase font-medium">Waktu</p>
              <p className="text-[11px] font-semibold text-slate-800">{resepsi.timeString}</p>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase font-medium">Tempat</p>
              <p className="text-[11px] font-semibold text-slate-800 truncate">{resepsi.venueName}</p>
            </div>
          </div>
        </div>

        {fullAddress && (
          <p className="text-[10px] text-slate-600 font-sans-body border-t border-blue-200/60 pt-2">
            {fullAddress}
          </p>
        )}
      </motion.div>

      {/* Note */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-2 text-[11px] text-slate-600 font-sans-body max-w-xs leading-relaxed shrink-0"
      >
        Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan terbesar bagi kami dan keluarga.
      </motion.div>
    </div>
  );
};
