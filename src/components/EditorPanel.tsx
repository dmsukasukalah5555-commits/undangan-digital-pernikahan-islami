import React, { useState } from 'react';
import { InvitationData } from '../types';
import { ISLAMIC_AUDIO_TRACKS, getTrackByUrl } from '../data/audioTracks';
import { compressImageFile } from '../utils/imageCompressor';
import { THEME_PRESETS } from '../utils/themePresets';
import { getShareableInvitationUrl } from '../utils/urlState';
import {
  Users,
  Calendar,
  Gift,
  Image as ImageIcon,
  Share2,
  Copy,
  RotateCcw,
  BookOpen,
  Check,
  Sparkles,
  Upload,
  Music,
  Radio,
  Play,
  Pause,
  Volume2,
  Loader2,
  Trash2,
  Plus,
  Palette,
  Instagram
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EditorPanelProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onResetDefault: () => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  onChange,
  activeSlideIndex,
  onSelectSlide,
  onResetDefault,
}) => {
  const [activeTab, setActiveTab] = useState<'couple' | 'theme' | 'event' | 'music' | 'verse' | 'gallery' | 'share'>('couple');
  const [shareFeedback, setShareFeedback] = useState(false);
  const [isPreviewAudioPlaying, setIsPreviewAudioPlaying] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const audioPreviewRef = React.useRef<HTMLAudioElement | null>(null);

  // Helper for updating nested objects
  const updateNestedField = (path: string[], value: any) => {
    const clone = JSON.parse(JSON.stringify(data));
    let current = clone;
    for (let i = 0; i < path.length - 1; i++) {
      current = current[path[i]];
    }
    current[path[path.length - 1]] = value;
    onChange(clone);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, path: string[]) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadStatus('Mengompres & memproses gambar...');
      const compressedDataUrl = await compressImageFile(file, 1200, 1200, 0.82);
      updateNestedField(path, compressedDataUrl);
      setUploadStatus('Foto berhasil diunggah!');
      setTimeout(() => setUploadStatus(null), 2500);
    } catch (err: any) {
      alert(err?.message || 'Gagal mengunggah foto. Pastikan format file berupa gambar (JPG, PNG).');
      setUploadStatus(null);
    } finally {
      e.target.value = '';
    }
  };

  const getShareLink = (guestName: string) => {
    return getShareableInvitationUrl(data, guestName);
  };

  const handleShareWhatsApp = () => {
    const text = `Undangan Pernikahan Islami Digital: ${data.groom.nickname} & ${data.bride.nickname}\n\nMohon doa restu untuk pernikahan kami pada ${data.akad.dayName}, ${data.akad.dateString}.`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setShareFeedback(true);
    setTimeout(() => setShareFeedback(false), 2000);
  };

  const slideNames = [
    'Slide 1: Cover Utama',
    'Slide 2: Salam & Ar-Rum 21',
    'Slide 3: Mempelai Wanita',
    'Slide 4: Mempelai Pria',
    'Slide 5: Akad Nikah',
    'Slide 6: Resepsi Pernikahan',
    'Slide 7: Galeri Foto',
    'Slide 8: Lokasi & Maps',
    'Slide 9: RSVP & Bagikan Link',
    'Slide 10: Doa Pengantin',
    'Slide 11: Penutup & Terima Kasih'
  ];

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl p-5 text-slate-100 space-y-5 shadow-2xl flex flex-col h-[780px]">
      {/* Studio Header */}
      <div className="flex justify-between items-center pb-3 border-b border-slate-800 shrink-0">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-950 text-blue-400 text-[10px] font-semibold border border-blue-800/60">
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span>Studio Designer Undangan</span>
          </div>
          <h2 className="text-lg font-bold text-white font-serif-heading mt-1">Editor Live Undangan 9:16</h2>
        </div>

        <button
          onClick={onResetDefault}
          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors text-xs flex items-center gap-1"
          title="Reset Ke Default Data"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Slide Quick Navigation Row */}
      <div className="space-y-1.5 shrink-0">
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Pilih Slide Untuk Dilihat:</span>
        <div className="flex gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
          {slideNames.map((name, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSlide(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all ${
                activeSlideIndex === idx
                  ? 'bg-blue-600 text-white shadow-md ring-2 ring-sky-400'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800 shrink-0 overflow-x-auto hide-scrollbar">
        {[
          { id: 'couple', label: 'Mempelai', icon: Users },
          { id: 'theme', label: 'Tema & Warna', icon: Palette },
          { id: 'event', label: 'Acara', icon: Calendar },
          { id: 'music', label: 'Musik Latar', icon: Music },
          { id: 'verse', label: 'Ayat & Doa', icon: BookOpen },
          { id: 'gallery', label: 'Galeri', icon: ImageIcon },
          { id: 'share', label: 'Share Link', icon: Share2 },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[80px] py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Form Content Body (Scrollable) */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs text-slate-300 hide-scrollbar">
        {/* Status Indicator Banner */}
        {uploadStatus && (
          <div className="bg-sky-950 border border-sky-400 text-sky-200 text-xs px-3 py-2 rounded-xl flex items-center justify-between shadow-lg animate-fadeIn">
            <div className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-sky-400 shrink-0" />
              <span>{uploadStatus}</span>
            </div>
          </div>
        )}

        {/* Tab 1: Mempelai */}
        {activeTab === 'couple' && (
          <div className="space-y-4">
            {/* Cover Photo / Background Image */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1 flex items-center justify-between">
                <span>Foto Cover / Background (Slide 1 &amp; 11)</span>
                <span className="text-[10px] text-slate-400 font-sans font-normal">Sampul Depan &amp; Penutup</span>
              </h3>
              <div className="flex items-center gap-3">
                {data.coverPhotoUrl ? (
                  <div className="relative group shrink-0">
                    <img
                      src={data.coverPhotoUrl}
                      alt="Cover Background"
                      className="w-16 h-20 object-cover rounded-xl border border-sky-400/50 shadow-md"
                    />
                    <button
                      type="button"
                      onClick={() => onChange({ ...data, coverPhotoUrl: '' })}
                      className="absolute -top-1.5 -right-1.5 p-1 bg-red-600 hover:bg-red-700 text-white rounded-full shadow transition-colors"
                      title="Hapus foto cover"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="w-16 h-20 rounded-xl border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500 bg-slate-900 shrink-0 text-[10px]">
                    <ImageIcon className="w-5 h-5 mb-1" />
                    <span>Tanpa Foto</span>
                  </div>
                )}
                <div className="flex-1 space-y-1.5">
                  <label className="text-[10px] text-slate-300 block font-medium">Ganti Foto Background Slide 1 &amp; 11</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, ['coverPhotoUrl'])}
                    className="w-full text-xs text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                  />
                  <p className="text-[9px] text-slate-400 leading-tight">
                    Foto ini akan tampil dengan efek transparan sebagai background di Slide 1 (Cover Utama) dan Slide 11 (Penutup).
                  </p>
                </div>
              </div>
            </div>

            {/* Bride Form */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
                Data Mempelai Wanita (Bride)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Lengkap &amp; Gelar</label>
                  <input
                    type="text"
                    value={data.bride.fullName}
                    onChange={(e) => updateNestedField(['bride', 'fullName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Panggilan</label>
                  <input
                    type="text"
                    value={data.bride.nickname}
                    onChange={(e) => updateNestedField(['bride', 'nickname'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Ayah</label>
                  <input
                    type="text"
                    value={data.bride.fatherName}
                    onChange={(e) => updateNestedField(['bride', 'fatherName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Ibu</label>
                  <input
                    type="text"
                    value={data.bride.motherName}
                    onChange={(e) => updateNestedField(['bride', 'motherName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Unggah Foto Mempelai Wanita</label>
                <div className="flex items-center gap-3">
                  {data.bride.photoUrl && (
                    <img
                      src={data.bride.photoUrl}
                      alt="Mempelai Wanita"
                      className="w-12 h-12 object-cover rounded-xl border border-sky-400/50 shrink-0 shadow-md"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, ['bride', 'photoUrl'])}
                    className="w-full text-xs text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Akun Instagram (Opsional)</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-2 text-pink-400 text-xs font-bold">@</span>
                  <input
                    type="text"
                    placeholder="sarah_azzahra (kosongkan jika tidak ingin ditampilkan)"
                    value={data.bride.instagram ? data.bride.instagram.replace('@', '') : ''}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      updateNestedField(['bride', 'instagram'], val ? `@${val.replace('@', '')}` : '');
                    }}
                    className="w-full pl-7 pr-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500"
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Kosongkan kolom ini jika tidak ingin menampilkan tombol Instagram di Slide 3.</p>
              </div>
            </div>

            {/* Groom Form */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
                Data Mempelai Pria (Groom)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Lengkap &amp; Gelar</label>
                  <input
                    type="text"
                    value={data.groom.fullName}
                    onChange={(e) => updateNestedField(['groom', 'fullName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Panggilan</label>
                  <input
                    type="text"
                    value={data.groom.nickname}
                    onChange={(e) => updateNestedField(['groom', 'nickname'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Ayah</label>
                  <input
                    type="text"
                    value={data.groom.fatherName}
                    onChange={(e) => updateNestedField(['groom', 'fatherName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Nama Ibu</label>
                  <input
                    type="text"
                    value={data.groom.motherName}
                    onChange={(e) => updateNestedField(['groom', 'motherName'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Unggah Foto Mempelai Pria</label>
                <div className="flex items-center gap-3">
                  {data.groom.photoUrl && (
                    <img
                      src={data.groom.photoUrl}
                      alt="Mempelai Pria"
                      className="w-12 h-12 object-cover rounded-xl border border-sky-400/50 shrink-0 shadow-md"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, ['groom', 'photoUrl'])}
                    className="w-full text-xs text-slate-400 file:mr-2 file:py-1 file:px-3 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Akun Instagram (Opsional)</label>
                <div className="relative">
                  <span className="absolute left-2.5 top-2 text-pink-400 text-xs font-bold">@</span>
                  <input
                    type="text"
                    placeholder="ahmad_syahputra (kosongkan jika tidak ingin ditampilkan)"
                    value={data.groom.instagram ? data.groom.instagram.replace('@', '') : ''}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      updateNestedField(['groom', 'instagram'], val ? `@${val.replace('@', '')}` : '');
                    }}
                    className="w-full pl-7 pr-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500"
                  />
                </div>
                <p className="text-[10px] text-slate-500 mt-1">Kosongkan kolom ini jika tidak ingin menampilkan tombol Instagram di Slide 4.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Tema & Latar Belakang */}
        {activeTab === 'theme' && (
          <div className="space-y-4">
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div>
                  <h3 className="font-bold text-sky-300 font-serif-heading text-sm flex items-center gap-2">
                    <Palette className="w-4 h-4 text-sky-400" />
                    Pilihan Tema & Latar Belakang
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Pilih skema warna dan tema nuansa background untuk seluruh slide undangan digital Anda.
                  </p>
                </div>
              </div>

              {/* Theme Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {THEME_PRESETS.map((preset) => {
                  const isSelected = (data.themePreset || 'royal-blue') === preset.id && !data.customBgColor;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        onChange({
                          ...data,
                          themePreset: preset.id,
                          customBgColor: undefined,
                        });
                      }}
                      className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between space-y-2 relative overflow-hidden ${
                        isSelected
                          ? 'bg-slate-900 border-sky-400 ring-2 ring-sky-400/50 shadow-lg shadow-sky-950/50'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                      }`}
                    >
                      {/* Color Bar / Swatch */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {preset.previewColors.map((color, i) => (
                            <span
                              key={i}
                              className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold border border-sky-400/40 flex items-center gap-1">
                            <Check className="w-3 h-3 text-sky-400" /> Active
                          </span>
                        )}
                      </div>

                      {/* Theme Name & Description */}
                      <div>
                        <h4 className="font-bold text-white text-xs">{preset.name}</h4>
                        <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5">{preset.description}</p>
                      </div>

                      {/* Preview Gradient Strip */}
                      <div className={`h-2.5 w-full rounded-full bg-gradient-to-r ${preset.coverGradient} border border-white/10`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Background Color Picker */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-2">
              <h4 className="font-semibold text-slate-200 text-xs flex items-center justify-between">
                <span>Warna Latar Belakang Custom (Opsional)</span>
                {data.customBgColor && (
                  <button
                    type="button"
                    onClick={() => updateNestedField(['customBgColor'], undefined)}
                    className="text-[10px] text-rose-400 hover:underline flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus Warna Custom
                  </button>
                )}
              </h4>
              <p className="text-[11px] text-slate-400">
                Pilih warna kustom jika Anda ingin menimpa warna gradasi latar belakang bawaan tema.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <input
                  type="color"
                  value={data.customBgColor || '#0f172a'}
                  onChange={(e) => updateNestedField(['customBgColor'], e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer bg-slate-900 border border-slate-700 p-0.5"
                />
                <input
                  type="text"
                  placeholder="#0f172a"
                  value={data.customBgColor || ''}
                  onChange={(e) => updateNestedField(['customBgColor'], e.target.value)}
                  className="px-3 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs w-36 font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Acara (Akad & Resepsi) */}
        {activeTab === 'event' && (
          <div className="space-y-4">
            {/* Akad Form */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
                Detail Akad Nikah
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Hari &amp; Tanggal</label>
                  <input
                    type="text"
                    value={data.akad.dateString}
                    onChange={(e) => updateNestedField(['akad', 'dateString'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Waktu / Jam</label>
                  <input
                    type="text"
                    value={data.akad.timeString}
                    onChange={(e) => updateNestedField(['akad', 'timeString'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Nama Masjid / Tempat</label>
                <input
                  type="text"
                  value={data.akad.venueName}
                  onChange={(e) => updateNestedField(['akad', 'venueName'], e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Alamat Lengkap &amp; Kota</label>
                <input
                  type="text"
                  value={data.akad.address}
                  onChange={(e) => updateNestedField(['akad', 'address'], e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Tautan Google Maps</label>
                <input
                  type="text"
                  value={data.akad.mapsUrl}
                  onChange={(e) => updateNestedField(['akad', 'mapsUrl'], e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>
            </div>

            {/* Resepsi Form */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
                Detail Resepsi Pernikahan
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Hari &amp; Tanggal</label>
                  <input
                    type="text"
                    value={data.resepsi.dateString}
                    onChange={(e) => updateNestedField(['resepsi', 'dateString'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-0.5">Waktu / Jam</label>
                  <input
                    type="text"
                    value={data.resepsi.timeString}
                    onChange={(e) => updateNestedField(['resepsi', 'timeString'], e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-0.5">Gedung / Tempat Resepsi</label>
                <input
                  type="text"
                  value={data.resepsi.venueName}
                  onChange={(e) => updateNestedField(['resepsi', 'venueName'], e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
                />
              </div>

            </div>
          </div>
        )}

        {/* Tab 3: Musik Latar Islami */}
        {activeTab === 'music' && (
          <div className="space-y-4">
            <audio ref={audioPreviewRef} src={data.bgMusicUrl} loop />

            {/* Currently Selected Active Track Preview Card */}
            <div className="bg-slate-950/90 p-4 rounded-2xl border border-blue-800/80 space-y-3 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-900/60 text-sky-300">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-xs">Musik Latar Aktif Saat Ini</h3>
                    <p className="text-[10px] text-sky-400 font-medium">{getTrackByUrl(data.bgMusicUrl).title}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!audioPreviewRef.current) return;
                    if (isPreviewAudioPlaying) {
                      audioPreviewRef.current.pause();
                      setIsPreviewAudioPlaying(false);
                    } else {
                      audioPreviewRef.current.play().then(() => setIsPreviewAudioPlaying(true)).catch(() => {});
                    }
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 ${
                    isPreviewAudioPlaying
                      ? 'bg-sky-400 text-slate-950 shadow-md ring-2 ring-sky-300'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  {isPreviewAudioPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Hentikan Tes</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Tes Putar</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-[11px] text-slate-400">
                Genre: <span className="text-slate-200 font-semibold">{getTrackByUrl(data.bgMusicUrl).genre}</span>
                <p className="text-[10px] text-slate-400 mt-0.5">{getTrackByUrl(data.bgMusicUrl).description}</p>
              </div>
            </div>

            {/* Preset Islamic Instrumental Tracks List */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
                <Radio className="w-4 h-4 text-sky-400" />
                <h3 className="font-bold text-sky-300 font-serif-heading text-sm">
                  Koleksi Preset Instrumen Islami
                </h3>
              </div>

              <div className="space-y-2">
                {ISLAMIC_AUDIO_TRACKS.map((track) => {
                  const isSelected = data.bgMusicUrl === track.url;
                  return (
                    <div
                      key={track.id}
                      className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'bg-blue-950/80 border-sky-400 shadow-md ring-1 ring-sky-400/50'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">{track.title}</span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 font-mono border border-slate-700">
                            {track.genre}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400">{track.description}</p>
                      </div>

                      <button
                        onClick={() => {
                          onChange({ ...data, bgMusicUrl: track.url });
                          if (audioPreviewRef.current) {
                            audioPreviewRef.current.src = track.url;
                            if (isPreviewAudioPlaying) {
                              audioPreviewRef.current.play().catch(() => {});
                            }
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1 transition-all ${
                          isSelected
                            ? 'bg-sky-400 text-slate-950 font-bold'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                            <span>Aktif</span>
                          </>
                        ) : (
                          <span>Pilih Lagu</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom Audio URL or Upload */}
            <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
                Lagu Kustom (Upload / URL Link)
              </h3>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Unggah MP3 Kustom dari Komputer/HP (Maks. 5MB)</label>
                <input
                  type="file"
                  accept="audio/mp3,audio/mpeg,audio/wav,audio/ogg,audio/m4a,audio/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    if (file.size > 5 * 1024 * 1024) {
                      alert('Ukuran file musik terlalu besar (Maksimal 5MB). Silakan gunakan file MP3 yang lebih kecil atau masukkan URL Direct Link MP3.');
                      e.target.value = '';
                      return;
                    }

                    try {
                      setUploadStatus('Membaca dan memproses file audio...');
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        if (typeof reader.result === 'string') {
                          onChange({ ...data, bgMusicUrl: reader.result });
                          setUploadStatus('Lagu kustom berhasil dimuat!');
                          setTimeout(() => setUploadStatus(null), 3000);
                        } else {
                          alert('Gagal membaca format file audio.');
                          setUploadStatus(null);
                        }
                      };
                      reader.onerror = () => {
                        alert('Terjadi kesalahan saat mengunggah file musik.');
                        setUploadStatus(null);
                      };
                      reader.readAsDataURL(file);
                    } catch (err) {
                      console.error('Audio upload error:', err);
                      alert('Gagal memproses file audio lokal.');
                      setUploadStatus(null);
                    } finally {
                      e.target.value = '';
                    }
                  }}
                  className="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                />
                <p className="text-[10px] text-slate-400 mt-1 italic">
                  *Tips: Musik dari upload lokal tersimpan di browser ini. Untuk pengiriman link ke tamu, disarankan memilih dari pilihan lagu Islami atau memasukkan URL MP3 publik.
                </p>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Atau Masukkan URL Audio MP3 Direct Link</label>
                <input
                  type="text"
                  value={data.bgMusicUrl}
                  onChange={(e) => onChange({ ...data, bgMusicUrl: e.target.value })}
                  placeholder="https://example.com/islamic-song.mp3"
                  className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-mono text-[11px]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Ayat & Doa */}
        {activeTab === 'verse' && (
          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="font-bold text-sky-300 font-serif-heading text-sm border-b border-slate-800 pb-1">
              QS. Ar-Rum 21 &amp; Doa Pengantin
            </h3>

            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Teks Arab QS. Ar-Rum 21</label>
              <textarea
                rows={2}
                value={data.quranVerse.arabicText}
                onChange={(e) => updateNestedField(['quranVerse', 'arabicText'], e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white font-arabic text-sm"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Terjemahan Indonesia</label>
              <textarea
                rows={3}
                value={data.quranVerse.translationId}
                onChange={(e) => updateNestedField(['quranVerse', 'translationId'], e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 block mb-0.5">Doa Pengantin (Barakallahu Laka...)</label>
              <textarea
                rows={2}
                value={data.doaText.translation}
                onChange={(e) => updateNestedField(['doaText', 'translation'], e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-xl text-white"
              />
            </div>
          </div>
        )}

        {/* Tab 4: Galeri Foto */}
        {activeTab === 'gallery' && (
          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm">
                Galeri Foto Pasangan
              </h3>
              <button
                onClick={() => {
                  const newGal = [...data.gallery, { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', caption: 'Momen Bahagia' }];
                  onChange({ ...data, gallery: newGal });
                }}
                className="px-2.5 py-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Foto</span>
              </button>
            </div>

            <div className="space-y-3">
              {data.gallery.map((photo, idx) => (
                <div key={idx} className="p-3 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <img src={photo.url} alt="" className="w-12 h-12 object-cover rounded-xl border border-slate-700 shrink-0" />
                    <input
                      type="text"
                      value={photo.caption}
                      onChange={(e) => {
                        const newGal = [...data.gallery];
                        newGal[idx].caption = e.target.value;
                        onChange({ ...data, gallery: newGal });
                      }}
                      placeholder="Keterangan foto..."
                      className="flex-1 px-2.5 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
                    />
                    <button
                      onClick={() => {
                        if (data.gallery.length <= 1) {
                          alert('Galeri minimal memiliki 1 foto.');
                          return;
                        }
                        const newGal = data.gallery.filter((_, i) => i !== idx);
                        onChange({ ...data, gallery: newGal });
                      }}
                      className="p-1.5 rounded-xl bg-red-950/60 text-red-400 hover:bg-red-900/80 transition-colors shrink-0"
                      title="Hapus foto ini"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          setUploadStatus('Mengompres & memproses foto galeri...');
                          const compressedDataUrl = await compressImageFile(file, 1200, 1200, 0.82);
                          const newGal = [...data.gallery];
                          newGal[idx].url = compressedDataUrl;
                          onChange({ ...data, gallery: newGal });
                          setUploadStatus('Foto galeri berhasil diperbarui!');
                          setTimeout(() => setUploadStatus(null), 2500);
                        } catch (err: any) {
                          alert(err?.message || 'Gagal mengunggah foto galeri.');
                          setUploadStatus(null);
                        } finally {
                          e.target.value = '';
                        }
                      }}
                      className="w-full text-[10px] text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-xl file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Share Link (Bagikan Undangan) */}
        {activeTab === 'share' && (
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-4">
            <div className="border-b border-slate-800 pb-2">
              <h3 className="font-bold text-sky-300 font-serif-heading text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4 text-sky-400" />
                <span>Bagikan Link Undangan Digital</span>
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Buat tautan khusus dengan nama tamu (Kepada Yth) lalu bagikan secara langsung via WhatsApp atau salin link.
              </p>
            </div>

            {/* Input Nama Tamu */}
            <div className="space-y-1.5 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <label className="text-[11px] font-semibold text-sky-200 block">Nama Tamu Undangan (Kepada Yth:)</label>
              <input
                type="text"
                value={data.guestName}
                onChange={(e) => onChange({ ...data, guestName: e.target.value })}
                placeholder="Contoh: Bapak Budi & Keluarga"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-medium focus:ring-1 focus:ring-sky-400 focus:outline-none"
              />
              <p className="text-[10px] text-slate-400">
                Nama ini akan muncul di Cover Utama (Slide 1) saat tamu membuka link.
              </p>
            </div>

            {/* Tautan Khusus Tamu */}
            <div className="space-y-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <label className="text-[11px] font-semibold text-sky-200 block">Tautan Undangan Khusus Tamu Ini (Tampilan Tamu Saja):</label>
              <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-sky-300 break-all select-all">
                {getShareLink(data.guestName)}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    const link = getShareLink(data.guestName);
                    navigator.clipboard.writeText(link);
                    confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
                    alert('Link undangan khusus tamu berhasil disalin!');
                  }}
                  className="py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Link Saja</span>
                </button>

                <button
                  onClick={() => {
                    const link = getShareLink(data.guestName);
                    const message = `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang *${data.guestName}* untuk menghadiri acara pernikahan kami:\n\n*${data.groom.nickname} & ${data.bride.nickname}*\n\nHari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}\n\nInfo selengkapnya & konfirmasi kehadiran (RSVP) dapat diakses melalui link undangan berikut:\n${link}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`;
                    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
                    window.open(waUrl, '_blank');
                  }}
                  className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Kirim ke WA</span>
                </button>
              </div>
            </div>

            {/* Preview Pesan Teks WhatsApp */}
            <div className="space-y-1.5 bg-slate-900 p-3 rounded-xl border border-slate-800">
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] font-semibold text-sky-200">Format Teks Undangan WhatsApp</label>
                <button
                  onClick={() => {
                    const link = getShareLink(data.guestName);
                    const message = `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang *${data.guestName}* untuk menghadiri acara pernikahan kami:\n\n*${data.groom.nickname} & ${data.bride.nickname}*\n\nHari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}\n\nInfo selengkapnya & konfirmasi kehadiran (RSVP) dapat diakses melalui link undangan berikut:\n${link}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`;
                    navigator.clipboard.writeText(message);
                    confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
                    alert('Format pesan undangan WhatsApp berhasil disalin!');
                  }}
                  className="text-[10px] text-sky-400 hover:underline flex items-center gap-1 font-medium"
                >
                  <Copy className="w-3 h-3" />
                  <span>Salin Seluruh Pesan</span>
                </button>
              </div>
              <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-300 font-sans leading-relaxed space-y-2 whitespace-pre-wrap">
{`Assalamu'alaikum Warahmatullahi Wabarakatuh.

Tanpa mengurangi rasa hormat, perkenankan kami mengundang *${data.guestName}* untuk menghadiri acara pernikahan kami:

*${data.groom.nickname} & ${data.bride.nickname}*

Hari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}

Info selengkapnya & RSVP dapat diakses melalui link undangan berikut:
${getShareLink(data.guestName)}

Merupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh.`}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
