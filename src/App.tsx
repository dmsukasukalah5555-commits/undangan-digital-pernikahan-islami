import React, { useState, useEffect } from 'react';
import { InvitationData } from './types';
import { defaultInvitationData } from './data/defaultData';
import { PhoneContainer } from './components/PhoneContainer';
import { EditorPanel } from './components/EditorPanel';
import { decodeInvitationData } from './utils/urlState';
import {
  Sparkles,
  Maximize2,
  Minimize2,
  Heart,
  Share2,
  Sliders,
  Smartphone,
  BookOpen,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [invitationData, setInvitationData] = useState<InvitationData>(() => {
    if (typeof window !== 'undefined') {
      let encodedPayload = '';
      if (window.location.hash.includes('d=')) {
        const hashMatch = window.location.hash.match(/(?:#|&)?d=([^&]+)/);
        if (hashMatch) encodedPayload = hashMatch[1];
      }
      if (!encodedPayload) {
        const params = new URLSearchParams(window.location.search);
        encodedPayload = params.get('d') || params.get('data') || '';
      }

      if (encodedPayload) {
        const decodedFromUrl = decodeInvitationData(encodedPayload);
        if (decodedFromUrl) {
          const params = new URLSearchParams(window.location.search);
          const guestParam = params.get('to') || params.get('guest') || params.get('nama');
          if (guestParam) {
            const decodedName = decodeURIComponent(guestParam).trim();
            if (decodedName) {
              decodedFromUrl.guestName = decodedName;
            }
          }
          return decodedFromUrl;
        }
      }
    }

    const saved = localStorage.getItem('wedding_invitation_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const merged = {
            ...defaultInvitationData,
            ...parsed,
            groom: { ...defaultInvitationData.groom, ...(parsed.groom || {}) },
            bride: { ...defaultInvitationData.bride, ...(parsed.bride || {}) },
            akad: { ...defaultInvitationData.akad, ...(parsed.akad || {}) },
            resepsi: { ...defaultInvitationData.resepsi, ...(parsed.resepsi || {}) },
            quranVerse: { ...defaultInvitationData.quranVerse, ...(parsed.quranVerse || {}) },
            doaText: { ...defaultInvitationData.doaText, ...(parsed.doaText || {}) },
            gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : defaultInvitationData.gallery,
            gifts: Array.isArray(parsed.gifts) && parsed.gifts.length > 0 ? parsed.gifts : defaultInvitationData.gifts,
          };
          if (merged.resepsi?.address?.includes('Jl. Raya Darmo No. 88')) {
            merged.resepsi.address = '';
          }
          if (merged.akad?.city === 'Surabaya, Jawa Timur') {
            merged.akad.city = '';
          }
          if (merged.resepsi?.city === 'Surabaya, Jawa Timur') {
            merged.resepsi.city = '';
          }
          if (merged.groom?.instagram?.includes('@ahmad')) {
            merged.groom.instagram = '';
          }
          if (merged.bride?.instagram?.includes('@sarah')) {
            merged.bride.instagram = '';
          }
          return merged;
        }
      } catch (e) {
        console.error('Error parsing saved wedding invitation data:', e);
      }
    }
    return defaultInvitationData;
  });

  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isFullscreenStory, setIsFullscreenStory] = useState<boolean>(false);
  const [isViewOnly, setIsViewOnly] = useState<boolean>(false);

  // Save to localStorage when invitationData updates
  useEffect(() => {
    try {
      localStorage.setItem('wedding_invitation_data', JSON.stringify(invitationData));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage (kemungkinan berkas audio/foto lokal melebihi batas simpan browser):', err);
    }
  }, [invitationData]);

  // Read guest name & view mode query params from URL if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const guestParam = params.get('to') || params.get('guest') || params.get('nama');
      if (guestParam) {
        const decoded = decodeURIComponent(guestParam);
        if (decoded.trim()) {
          setInvitationData((prev) => ({
            ...prev,
            guestName: decoded.trim(),
          }));
        }
      }

      const modeParam = params.get('mode') || params.get('view') || params.get('invitation');
      const hasDataPayload = window.location.hash.includes('d=') || params.has('d') || params.has('data');
      if (modeParam === 'view' || modeParam === '1' || modeParam === 'true' || guestParam || hasDataPayload) {
        setIsViewOnly(true);
      }
    }
  }, []);

  const handleResetDefault = () => {
    if (window.confirm('Apakah Anda yakin ingin mengembalikan semua data ke preset default?')) {
      setInvitationData(defaultInvitationData);
      localStorage.removeItem('wedding_invitation_data');
    }
  };

  // If in View-Only / Shared Invitation mode (e.g. ?mode=view)
  if (isViewOnly) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-0 md:p-4 relative font-sans-body selection:bg-blue-600 selection:text-white">
        <PhoneContainer
          data={invitationData}
          activeSlideIndex={activeSlideIndex}
          onSlideChange={setActiveSlideIndex}
          isFullscreen={true}
          onToggleFullscreen={() => {}}
          onDataChange={setInvitationData}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Studio Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Title & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Heart className="w-5 h-5 fill-white/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white font-serif-heading tracking-wide">
                  Undangan Digital Pernikahan Islami
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-blue-950 text-sky-300 text-[10px] font-bold border border-blue-800/80">
                  Rasio 9:16
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Modern Islamic Luxury • Preset Gradient Royal Blue &amp; White
              </p>
            </div>
          </div>

          {/* Action Shortcuts Header */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={() => setIsViewOnly(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition-all active:scale-95"
              title="Lihat Tampilan Seperti Tamu (Tanpa Panel Editor)"
            >
              <Smartphone className="w-3.5 h-3.5 text-sky-400" />
              <span>Tampilan Tamu</span>
            </button>

            <button
              onClick={() => setIsFullscreenStory(true)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition-all active:scale-95"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Layar Penuh</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Body Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 9:16 Smartphone Live Preview Frame */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-3">
          <div className="flex items-center gap-2 text-xs text-sky-400 font-semibold uppercase tracking-wider">
            <Smartphone className="w-4 h-4 text-blue-500" />
            <span>Tampilan Smartphone (1080 × 1920)</span>
          </div>

          <PhoneContainer
            data={invitationData}
            activeSlideIndex={activeSlideIndex}
            onSlideChange={setActiveSlideIndex}
            onToggleFullscreen={() => setIsFullscreenStory(true)}
            onDataChange={setInvitationData}
          />
        </div>

        {/* Right Column: Live Editor & Customizer Studio */}
        <div className="lg:col-span-7">
          <EditorPanel
            data={invitationData}
            onChange={setInvitationData}
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={setActiveSlideIndex}
            onResetDefault={handleResetDefault}
          />
        </div>
      </main>

      {/* Fullscreen Presentation Modal */}
      {isFullscreenStory && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-0 md:p-4">
          <button
            onClick={() => setIsFullscreenStory(false)}
            className="absolute top-4 right-4 z-50 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 backdrop-blur-md shadow-xl transition-all"
            title="Keluarkan Dari Layar Penuh"
          >
            <X className="w-5 h-5" />
          </button>

          <PhoneContainer
            data={invitationData}
            activeSlideIndex={activeSlideIndex}
            onSlideChange={setActiveSlideIndex}
            isFullscreen={true}
            onToggleFullscreen={() => setIsFullscreenStory(false)}
            onDataChange={setInvitationData}
          />
        </div>
      )}

      {/* Studio Footer */}
      <footer className="border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500">
        <p>
          Studio Undangan Digital Pernikahan Islami Indonesia 9:16 • 11 Slide Lengkap dengan Ekspor PPTX &amp; Customizer
        </p>
      </footer>
    </div>
  );
}
