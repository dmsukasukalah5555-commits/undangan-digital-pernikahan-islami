import React, { useState, useEffect, useRef } from 'react';
import { getInvitationBySlug } from '../services/publishingService';
import { InvitationRecord } from '../services/invitationService';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';
import { Slide1Cover } from '../components/slides/Slide1Cover';
import { Slide2Salam } from '../components/slides/Slide2Salam';
import { Slide3Bride } from '../components/slides/Slide3Bride';
import { Slide4Groom } from '../components/slides/Slide4Groom';
import { Slide5Akad } from '../components/slides/Slide5Akad';
import { Slide6Resepsi } from '../components/slides/Slide6Resepsi';
import { Slide7Gallery } from '../components/slides/Slide7Gallery';
import { Slide8Location } from '../components/slides/Slide8Location';
import { Slide9GiftRSVP } from '../components/slides/Slide9GiftRSVP';
import { Slide10Doa } from '../components/slides/Slide10Doa';
import { Slide11Closing } from '../components/slides/Slide11Closing';
import {
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  Heart,
  Sparkles,
  Share2,
  QrCode,
  Copy,
  Check,
  MessageCircle,
  Facebook,
  Send,
  Mail
} from 'lucide-react';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';

interface PublicInvitationPageProps {
  slug: string;
}

export const PublicInvitationPage: React.FC<PublicInvitationPageProps> = ({ slug }) => {
  const [record, setRecord] = useState<InvitationRecord | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [showQrModal, setShowQrModal] = useState<boolean>(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const inv = await getInvitationBySlug(slug);
        if (inv) {
          setRecord(inv);
        } else {
          setError('Undangan tidak ditemukan atau belum dipublikasikan.');
        }
      } catch (err) {
        setError('Gagal memuat undangan.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  const data: InvitationData = record?.json_data || defaultInvitationData;

  // Generate QR Code
  useEffect(() => {
    const currentUrl = window.location.href;
    QRCode.toDataURL(currentUrl, { width: 300, margin: 2, color: { dark: '#0f172a', light: '#ffffff' } })
      .then(url => setQrCodeDataUrl(url))
      .catch(() => {});
  }, [slug]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setActiveSlideIndex(1);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlayingMusic(true);
      }).catch(() => {
        setIsPlayingMusic(false);
      });
    }
    confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 } });
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlayingMusic) {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlayingMusic(true);
    }
  };

  const slides = [
    <Slide1Cover key="s1" data={data} onOpenInvitation={handleOpenInvitation} isOpened={isOpened} />,
    <Slide2Salam key="s2" data={data} />,
    <Slide3Bride key="s3" data={data} />,
    <Slide4Groom key="s4" data={data} />,
    <Slide5Akad key="s5" data={data} />,
    <Slide6Resepsi key="s6" data={data} />,
    <Slide7Gallery key="s7" data={data} />,
    <Slide8Location key="s8" data={data} />,
    <Slide9GiftRSVP key="s9" data={data} />,
    <Slide10Doa key="s10" data={data} />,
    <Slide11Closing key="s11" data={data} />,
  ];

  const handleNextSlide = () => {
    if (activeSlideIndex < slides.length - 1) {
      setActiveSlideIndex(activeSlideIndex + 1);
    }
  };

  const handlePrevSlide = () => {
    if (activeSlideIndex > 0) {
      setActiveSlideIndex(activeSlideIndex - 1);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-400 gap-3 font-sans-body">
        <div className="w-10 h-10 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
        <p className="text-xs">Memuat Undangan Suci...</p>
      </div>
    );
  }

  if (error || !record) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center font-sans-body">
        <div className="w-16 h-16 rounded-3xl bg-rose-950/40 border border-rose-800/60 flex items-center justify-center text-rose-400 mb-4">
          <Heart className="w-8 h-8" />
        </div>
        <h1 className="text-xl font-bold text-white font-serif mb-2">Undangan Tidak Ditemukan</h1>
        <p className="text-xs text-slate-400 max-w-sm mb-6">{error || 'Tautan undangan ini mungkin sudah kadaluarsa atau tidak valid.'}</p>
        <a
          href="#/"
          className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs shadow transition"
        >
          Buat Undangan Sendiri
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative font-sans-body overflow-hidden select-none">
      <audio ref={audioRef} src={data.bgMusicUrl} loop preload="auto" playsInline />

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-950 to-slate-950 pointer-events-none" />

      {/* Main 9:16 Mobile View Frame */}
      <div className="relative w-full max-w-[420px] h-[100vh] sm:h-[840px] bg-slate-900 shadow-2xl sm:rounded-3xl overflow-hidden flex flex-col border border-slate-800">
        {/* Top Navbar overlay */}
        <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between p-3 bg-gradient-to-b from-slate-950/80 to-transparent pointer-events-auto">
          <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60 text-white text-[11px] font-medium shadow">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-serif">{data.groom.nickname} &amp; {data.bride.nickname}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowQrModal(true)}
              className="p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-sky-300 border border-slate-700/60 backdrop-blur-md shadow transition"
              title="QR Code Undangan"
            >
              <QrCode className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              className="p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-sky-300 border border-slate-700/60 backdrop-blur-md shadow transition"
              title="Bagikan Undangan"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={toggleMusic}
              className={`p-2 rounded-full border backdrop-blur-md shadow transition ${
                isPlayingMusic
                  ? 'bg-sky-600 text-white border-sky-500 animate-pulse'
                  : 'bg-slate-900/80 text-slate-400 border-slate-700/60'
              }`}
              title={isPlayingMusic ? 'Matikan Musik' : 'Putar Musik'}
            >
              {isPlayingMusic ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Slides Content Container */}
        <div className="flex-1 relative overflow-hidden">
          <div
            className="absolute inset-0 transition-transform duration-500 ease-out flex flex-col"
            style={{ transform: `translateY(-${activeSlideIndex * 100}%)` }}
          >
            {slides.map((slide, idx) => (
              <div key={idx} className="w-full h-full shrink-0 relative">
                {slide}
              </div>
            ))}
          </div>
        </div>

        {/* Slide Navigation Controls */}
        {isOpened && (
          <div className="absolute bottom-4 inset-x-0 z-30 flex items-center justify-center gap-3 pointer-events-auto">
            <button
              onClick={handlePrevSlide}
              disabled={activeSlideIndex === 0}
              className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 disabled:opacity-30 shadow-lg backdrop-blur-md transition"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
            <span className="px-3 py-1 rounded-full bg-slate-900/80 text-sky-300 text-[11px] font-mono border border-slate-700 backdrop-blur-md">
              {activeSlideIndex + 1} / {slides.length}
            </span>
            <button
              onClick={handleNextSlide}
              disabled={activeSlideIndex === slides.length - 1}
              className="p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 disabled:opacity-30 shadow-lg backdrop-blur-md transition"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4 text-sky-400" /> Bagikan Undangan
              </h3>
              <button onClick={() => setShowShareModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-2">
              <label className="text-slate-400 font-medium block">Tautan Undangan</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={window.location.href}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 text-[11px]"
                />
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl font-semibold flex items-center gap-1 shrink-0 transition"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Disalin' : 'Salin'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={`https://wa.me/?text=${encodeURIComponent('Undangan Pernikahan ' + data.groom.fullName + ' & ' + data.bride.fullName + ': ' + window.location.href)}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center justify-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent('Pernikahan ' + data.groom.fullName + ' & ' + data.bride.fullName)}`}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 font-semibold flex items-center justify-center gap-2 transition"
              >
                <Send className="w-4 h-4" /> Telegram
              </a>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl text-center">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <QrCode className="w-4 h-4 text-sky-400" /> QR Code Tamu
              </h3>
              <button onClick={() => setShowQrModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="p-4 bg-white rounded-2xl inline-block shadow-inner mx-auto">
              {qrCodeDataUrl && <img src={qrCodeDataUrl} alt="QR Code" className="w-48 h-48 mx-auto" />}
            </div>

            <p className="text-xs text-slate-400">Scan QR Code ini menggunakan kamera smartphone untuk membuka undangan.</p>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
