import React, { useState } from 'react';
import { motion } from 'motion/react';
import { InvitationData, RSVPItem } from '../../types';
import { FloralCornerOrnament, FloatingParticles } from '../IslamicDecorations';
import { CheckCircle, Send, Sparkles, MessageCircle, Share2, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { getThemePreset } from '../../utils/themePresets';

export const Slide9GiftRSVP: React.FC<{ data: InvitationData }> = ({ data }) => {
  const theme = getThemePreset(data.themePreset);
  // RSVP Form State
  const [rsvpName, setRsvpName] = useState(data.guestName !== 'Bapak/Ibu/Saudara/i' ? data.guestName : '');
  const [guestCount, setGuestCount] = useState(1);
  const [status, setStatus] = useState<'hadir' | 'ragu' | 'tidak_hadir'>('hadir');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [rsvpList, setRsvpList] = useState<RSVPItem[]>([
    {
      id: '1',
      name: 'Ustadz Abdullah & Keluarga',
      guestCount: 2,
      status: 'hadir',
      message: 'Barakallahu laka wa baraka alaikuma. Semoga menjadi keluarga sakinah mawaddah warahmah.',
      createdAt: 'Baru saja'
    },
    {
      id: '2',
      name: 'Dra. Hj. Fatimah',
      guestCount: 1,
      status: 'hadir',
      message: 'Selamat untuk Ahmad dan Sarah. Semoga senantiasa dalam lindungan Allah SWT.',
      createdAt: '1 jam lalu'
    }
  ]);

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    const newItem: RSVPItem = {
      id: Date.now().toString(),
      name: rsvpName,
      guestCount,
      status,
      message: message || 'Selamat untuk kedua mempelai!',
      createdAt: 'Baru saja'
    };

    setRsvpList([newItem, ...rsvpList]);
    setSubmitted(true);
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
  };

  const handleWhatsAppSend = () => {
    const text = `Assalamu'alaikum, saya *${rsvpName || 'Tamu Undangan'}* mengonfirmasi bahwa saya *${
      status === 'hadir' ? 'Hadir (' + guestCount + ' orang)' : status === 'ragu' ? 'Masih Ragu' : 'Tidak Dapat Hadir'
    }* di acara pernikahan ${data.groom.nickname} & ${data.bride.nickname}. ${
      message ? '\nDoa/Ucapan: "' + message + '"' : ''
    }`;

    const url = `https://wa.me/${data.contactWhatsApp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleCopyInvitationLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(rsvpName || data.guestName)}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopiedLink(false), 2500);
  };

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
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 font-semibold text-xs border border-white shadow-sm flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Konfirmasi &amp; Bagikan</span>
        </span>
      </motion.div>

      {/* Main Content Card */}
      <div className="relative z-10 my-auto w-full max-w-sm shrink-0 my-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel p-4 rounded-3xl shadow-xl border border-white space-y-3.5 text-left"
        >
          <div className="text-center space-y-0.5">
            <h3 className="text-lg font-serif-heading font-bold text-blue-950">Konfirmasi Kehadiran &amp; Doa</h3>
            <p className="text-[10px] text-slate-500">Mohon konfirmasi agar kami dapat mempersiapkan hidangan</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleRSVPSubmit} className="space-y-2.5">
              <div>
                <label className="text-[10px] font-semibold text-blue-900 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Masukkan Nama Anda..."
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 border border-blue-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-semibold text-blue-900 block mb-1">Status Kehadiran</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-2.5 py-2 text-xs rounded-xl bg-white/90 border border-blue-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="hadir">Hadir</option>
                    <option value="ragu">Masih Ragu</option>
                    <option value="tidak_hadir">Tidak Hadir</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-blue-900 block mb-1">Jumlah Tamu</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 border border-blue-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-semibold text-blue-900 block mb-1">Ucapan &amp; Doa Restu</label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan doa ucapan selamat..."
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 border border-blue-200 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-1 grid grid-cols-2 gap-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-medium text-xs shadow-md flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim RSVP</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyInvitationLink}
                  className="w-full py-2.5 rounded-xl bg-white border border-blue-300 hover:bg-blue-50 text-blue-900 font-semibold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Bagikan Link</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center space-y-3 py-2">
              <div className="w-10 h-10 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-blue-950">Terima kasih atas konfirmasi Anda!</p>
              <p className="text-[10px] text-slate-600">Doa restu Anda sangat berarti bagi kami.</p>

              <div className="space-y-2">
                <button
                  onClick={handleWhatsAppSend}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-md flex items-center justify-center gap-1.5 transition-transform active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-100" />
                  <span>Konfirmasi via WhatsApp</span>
                </button>

                <button
                  onClick={handleCopyInvitationLink}
                  className="w-full py-2 rounded-xl bg-sky-100/80 hover:bg-sky-200 text-blue-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Link Undangan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-blue-600" />
                      <span>Salin Link Undangan Ini</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Footer hint */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 pt-1 text-[10px] text-slate-500 font-sans-body flex items-center justify-center gap-1 shrink-0"
      >
        <Sparkles className="w-3 h-3 text-blue-500" />
        <span>Jazakumullah Khairan Katsiran</span>
      </motion.div>
    </div>
  );
};

