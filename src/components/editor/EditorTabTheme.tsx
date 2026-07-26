import React from 'react';
import { InvitationData } from '../../types';
import { THEME_PRESETS } from '../../utils/themePresets';
import { Palette, Frame } from 'lucide-react';

interface EditorTabThemeProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
}

export const EditorTabTheme: React.FC<EditorTabThemeProps> = ({ data, onChange }) => {
  const frameOptions = [
    { id: 'islamic-gold', label: 'Ornamen Kubah & Bulan Sabit Emas', desc: 'Bingkai sudut mewah dengan simbol bintang & bulan sabit' },
    { id: 'islamic-arch', label: 'Lengkungan Mihrab Madinah', desc: 'Desain siluet mihrab masjid yang khidmat dan agung' },
    { id: 'islamic-geometric', label: 'Pola Geometris Arabesque', desc: 'Motif seni rupa islamik geometris klasik yang elegan' },
    { id: 'islamic-calligraphy', label: 'Bingkai Kaligrafi Barokah', desc: 'Berhiaskan kaligrafi Basmalah penuh keberkahan' },
    { id: 'none', label: 'Tanpa Bingkai (Polos)', desc: 'Tampilan bersih tanpa ornamen bingkai' },
  ];

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      {/* Theme Presets */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Palette className="w-4 h-4 text-sky-400" /> Pilih Tema Warna Eksklusif
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {THEME_PRESETS.map((preset) => {
            const isSelected = data.themePreset === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onChange({ ...data, themePreset: preset.id })}
                className={`p-3 rounded-xl border text-left flex flex-col gap-2 transition-all ${
                  isSelected
                    ? 'border-sky-500 bg-sky-950/40 ring-2 ring-sky-500/30 shadow-md'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded-full border border-white/20 shadow-inner"
                    style={{ backgroundColor: preset.previewColors[1] || preset.previewColors[0] }}
                  />
                  <span className="font-medium text-slate-100 text-xs">{preset.name}</span>
                </div>
                <div className="text-[10px] text-slate-400 leading-tight">{preset.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Frame Styles */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Frame className="w-4 h-4 text-sky-400" /> Pilihan Bingkai Islami Kartu Slide
        </h3>
        <p className="text-[11px] text-slate-400">
          Pilih bingkai ornamen Islami agar setiap slide undangan terlihat artistik dan syahdu.
        </p>
        <div className="space-y-2.5">
          {frameOptions.map((frame) => {
            const isSelected = (data.frameStyle || 'islamic-gold') === frame.id;
            return (
              <div
                key={frame.id}
                onClick={() => onChange({ ...data, frameStyle: frame.id as any })}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'border-sky-500 bg-sky-950/50 ring-1 ring-sky-500/30'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                }`}
              >
                <div className={`w-4 h-4 rounded-full mt-0.5 border flex items-center justify-center ${isSelected ? 'border-sky-400 bg-sky-500' : 'border-slate-600 bg-transparent'}`}>
                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-slate-100 text-xs">{frame.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{frame.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
