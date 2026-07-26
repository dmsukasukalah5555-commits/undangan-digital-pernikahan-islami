import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { InvitationData, GalleryPhoto } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { Camera, Sparkles, X, Maximize2 } from 'lucide-react';
import { getThemePreset } from '../../utils/themePresets';

export const Slide7Gallery: React.FC<{ data: InvitationData }> = ({ data }) => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const theme = getThemePreset(data.themePreset);

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-400 opacity-70" />

      {/* Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 flex flex-col items-center space-y-1 shrink-0"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <Camera className="w-3.5 h-3.5 text-blue-600" />
          <span>Galeri Momen Bahagia</span>
        </span>
        <h2 className="text-xl font-serif-heading font-bold text-blue-950">Momen Indah Mempelai</h2>
      </motion.div>

      {/* Gallery Grid Layout */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto grid grid-cols-2 gap-2 w-full max-w-sm shrink-0 my-2"
      >
        {data.gallery.slice(0, 4).map((photo, index) => (
          <motion.div
            key={photo.id || index}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedPhoto(photo)}
            className={`relative group cursor-pointer overflow-hidden rounded-2xl glass-panel p-1 border border-white/80 shadow-md ${
              index === 0 ? 'col-span-2 h-36' : 'h-28'
            }`}
          >
            <img
              src={photo.url}
              alt={photo.caption || 'Gallery Photo'}
              className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-end p-2">
              <span className="text-[10px] text-white font-medium truncate flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-sky-300 shrink-0" />
                {photo.caption}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer Subtext */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-2 text-[10px] text-slate-500 font-sans-body flex items-center justify-center gap-1 shrink-0"
      >
        <Sparkles className="w-3.5 h-3.5 text-blue-500" />
        <span>Ketuk foto untuk memperbesar tampilan</span>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full glass-panel p-3 rounded-3xl border border-white/40 text-center space-y-3"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                className="w-full max-h-[60vh] object-contain rounded-2xl"
              />
              <p className="text-xs text-blue-950 font-medium font-sans-body px-2">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
