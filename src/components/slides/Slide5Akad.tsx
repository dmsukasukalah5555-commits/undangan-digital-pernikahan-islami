import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { MosqueIcon, FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide5Akad: React.FC<{ data: InvitationData }> = ({ data }) => {
  const { akad } = data;
  const theme = getThemePreset(data.themePreset);

  // Countdown Calculation
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-10-24T08:00:00+07:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const fullAddress = [akad.address, akad.city].filter(Boolean).join(', ');

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-300 opacity-80" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-300 opacity-80" />

      {/* Mosque Icon & Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 flex flex-col items-center space-y-1.5 shrink-0"
      >
        <div className="p-2.5 rounded-2xl glass-panel shadow-md text-blue-800">
          <MosqueIcon className="w-8 h-8 text-blue-700" />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Sparkles className="w-3 h-3 text-blue-600" />
          <span>{akad.title}</span>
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
          <p className="text-[11px] uppercase tracking-widest text-blue-700 font-semibold">{akad.dayName}</p>
          <h2 className="text-2xl font-serif-heading font-bold text-blue-950">{akad.dateString}</h2>
        </div>

        <div className="grid grid-cols-2 gap-2 text-left pt-2 border-t border-blue-200/60">
          <div className="flex items-start gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase font-medium">Waktu</p>
              <p className="text-[11px] font-semibold text-slate-800">{akad.timeString}</p>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-[9px] text-slate-500 uppercase font-medium">Lokasi</p>
              <p className="text-[11px] font-semibold text-slate-800 truncate">{akad.venueName}</p>
            </div>
          </div>
        </div>

        {fullAddress && (
          <p className="text-[10px] text-slate-600 font-sans-body border-t border-blue-200/60 pt-2">
            {fullAddress}
          </p>
        )}
      </motion.div>

      {/* Countdown Timer */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-2 w-full max-w-xs space-y-1.5 shrink-0"
      >
        <p className="text-[10px] uppercase tracking-widest text-blue-800 font-medium flex items-center justify-center gap-1">
          <Calendar className="w-3 h-3" />
          <span>Hitung Mundur Acara</span>
        </p>

        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: 'Hari', value: timeLeft.days },
            { label: 'Jam', value: timeLeft.hours },
            { label: 'Menit', value: timeLeft.minutes },
            { label: 'Detik', value: timeLeft.seconds }
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-1.5 rounded-xl border border-white text-center">
              <span className="block text-sm font-bold text-blue-950 font-serif-heading">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="block text-[8px] uppercase tracking-wider text-slate-500 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
