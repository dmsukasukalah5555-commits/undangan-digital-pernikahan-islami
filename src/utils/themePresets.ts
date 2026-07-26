export interface ThemePresetOption {
  id: 'royal-blue' | 'emerald-gold' | 'rose-gold' | 'navy-dark' | 'soft-pastel' | 'luxury-dark';
  name: string;
  description: string;
  previewColors: string[];
  coverGradient: string;
  slideGradient: string;
}

export const THEME_PRESETS: ThemePresetOption[] = [
  {
    id: 'royal-blue',
    name: 'Royal Blue & Gold',
    description: 'Biru Kerajaan elegan dengan aksen emas Islami',
    previewColors: ['#0F172A', '#1E3A8A', '#38BDF8'],
    coverGradient: 'from-slate-900 via-blue-950 to-slate-900',
    slideGradient: 'from-sky-50 via-blue-50/80 to-slate-100',
  },
  {
    id: 'emerald-gold',
    name: 'Emerald Green & Gold',
    description: 'Hijau Zamrud Islami yang teduh, sejuk dan mewah',
    previewColors: ['#022C22', '#065F46', '#34D399'],
    coverGradient: 'from-emerald-950 via-teal-900 to-slate-950',
    slideGradient: 'from-emerald-50 via-teal-50/80 to-stone-100',
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold & Warm Beige',
    description: 'Nuansa Mawar Anggun dan Krem Hangat yang manis',
    previewColors: ['#4C0519', '#881337', '#FB7185'],
    coverGradient: 'from-stone-950 via-rose-950 to-amber-950',
    slideGradient: 'from-rose-50 via-orange-50/70 to-stone-100',
  },
  {
    id: 'navy-dark',
    name: 'Navy Midnight & Indigo',
    description: 'Biru Malam bertabur bintang yang syahdu dan tenang',
    previewColors: ['#030712', '#1E1B4B', '#6366F1'],
    coverGradient: 'from-slate-950 via-indigo-950 to-slate-950',
    slideGradient: 'from-indigo-50/90 via-slate-50 to-blue-50',
  },
  {
    id: 'soft-pastel',
    name: 'Soft Pastel Sky',
    description: 'Warna langit pastel yang lembut dan modern',
    previewColors: ['#082F49', '#0284C7', '#7DD3FC'],
    coverGradient: 'from-sky-950 via-blue-900 to-slate-900',
    slideGradient: 'from-sky-100/80 via-blue-50 to-cyan-50',
  },
  {
    id: 'luxury-dark',
    name: 'Luxury Black & Gold',
    description: 'Hitam Emas Premium yang eksklusif dan elegan',
    previewColors: ['#09090B', '#27272A', '#EAB308'],
    coverGradient: 'from-zinc-950 via-stone-900 to-black',
    slideGradient: 'from-stone-100 via-amber-50/60 to-zinc-100',
  },
];

export const getThemePreset = (presetId?: string): ThemePresetOption => {
  return THEME_PRESETS.find(p => p.id === presetId) || THEME_PRESETS[0];
};
