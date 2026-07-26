import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { InvitationData } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { MapPin, Navigation, ExternalLink, QrCode } from 'lucide-react';
import QRCode from 'qrcode';
import { getThemePreset } from '../../utils/themePresets';

export const Slide8Location: React.FC<{ data: InvitationData }> = ({ data }) => {
  const { akad } = data;
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const theme = getThemePreset(data.themePreset);

  useEffect(() => {
    QRCode.toDataURL(akad.mapsUrl || 'https://maps.google.com', {
      margin: 1,
      width: 140,
      color: {
        dark: '#1E3A8A',
        light: '#FFFFFF'
      }
    })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error(err));
  }, [akad.mapsUrl]);

  const locationAddress = [akad.venueName, akad.address, akad.city].filter(Boolean).join(', ');

  return (
    <div
      style={data.customBgColor ? { backgroundColor: data.customBgColor } : undefined}
      className={`relative w-full h-full flex flex-col justify-between items-center text-center pt-12 pb-14 px-4 overflow-y-auto hide-scrollbar bg-gradient-to-b ${theme.slideGradient} text-slate-800`}
    >
      <FloatingParticles />
      <FloralCornerOrnament position="tl" className="top-2 left-2 w-20 h-20 text-sky-400 opacity-70" />
      <FloralCornerOrnament position="tr" className="top-2 right-2 w-20 h-20 text-sky-400 opacity-70" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 pt-2 flex flex-col items-center space-y-1 shrink-0"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-pill text-[11px] font-semibold text-blue-900 border border-white">
          <MapPin className="w-3 h-3 text-blue-600" />
          <span>Denah &amp; Lokasi Acara</span>
        </span>
        <h2 className="text-xl font-serif-heading font-bold text-blue-950">Petunjuk Arah Lokasi</h2>
      </motion.div>

      {/* Main Map Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="relative z-10 my-auto glass-panel p-3.5 rounded-3xl shadow-xl border border-white max-w-sm space-y-3 w-full text-left shrink-0 my-2"
      >
        {/* Simulated Map Graphic Container */}
        <div className="relative w-full h-32 rounded-2xl overflow-hidden border border-blue-200 bg-sky-200/50 flex flex-col justify-between p-2.5">
          {/* Map Grid Background pattern */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px), radial-gradient(#1e3a8a 1px, #e0f2fe 1px)',
              backgroundSize: '16px 16px',
              backgroundPosition: '0 0, 8px 8px'
            }}
          />

          <div className="relative z-10 flex justify-between items-start">
            <span className="px-2 py-0.5 rounded-lg bg-white/90 text-[10px] font-bold text-blue-900 shadow-sm flex items-center gap-1">
              <Navigation className="w-3 h-3 text-blue-600 animate-bounce" />
              <span>Google Maps Ready</span>
            </span>

            {/* QR Code */}
            {qrCodeDataUrl && (
              <div className="bg-white p-1 rounded-xl shadow-md border border-blue-100">
                <img src={qrCodeDataUrl} alt="Location QR Code" className="w-10 h-10" />
              </div>
            )}
          </div>

          <div className="relative z-10 bg-white/95 p-2 rounded-xl shadow-sm border border-blue-100">
            <p className="text-xs font-bold text-blue-950 font-serif-heading">{akad.venueName}</p>
            {akad.address && <p className="text-[10px] text-slate-600 truncate">{akad.address}</p>}
          </div>
        </div>

        {/* Address Details */}
        <div className="space-y-0.5">
          <p className="text-[10px] text-blue-700 font-semibold uppercase tracking-wider">Alamat Lengkap</p>
          <p className="text-[11px] text-slate-800 font-sans-body leading-relaxed">
            {locationAddress}
          </p>
        </div>

        {/* Buka Google Maps Button */}
        <a
          href={akad.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium text-xs shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
        >
          <ExternalLink className="w-3.5 h-3.5 text-sky-200" />
          <span>Buka Google Maps</span>
        </a>
      </motion.div>

      {/* QR Code Hint */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-1 text-[10px] text-slate-500 font-sans-body flex items-center justify-center gap-1 shrink-0"
      >
        <QrCode className="w-3.5 h-3.5 text-blue-600" />
        <span>Pindai QR Code untuk navigasi lokasi langsung</span>
      </motion.div>
    </div>
  );
};
