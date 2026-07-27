import React, { useState, useEffect } from 'react';
import { InvitationData } from '../../types';
import { getShareableInvitationUrl } from '../../utils/urlState';
import { publishInvitation, getAnalytics, AnalyticsData } from '../../services/publishingService';
import {
  Share2,
  Copy,
  Send,
  Globe,
  QrCode,
  BarChart3,
  Smartphone,
  Laptop,
  Check,
  Facebook,
  Mail,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';

interface EditorTabShareProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
}

export const EditorTabShare: React.FC<EditorTabShareProps> = ({ data, onChange }) => {
  const [slugInput, setSlugInput] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishResultSlug, setPublishResultSlug] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  const activeInvitationId = 'mock-inv-1'; // Can be adapted if active record ID is known

  useEffect(() => {
    // Load initial analytics if any
    getAnalytics(activeInvitationId).then(res => setAnalytics(res));
  }, []);

  const handlePublish = async () => {
    setPublishing(true);
    setPublishError(null);
    try {
      const res = await publishInvitation(activeInvitationId, slugInput);
      if (res.error) {
        setPublishError(res.error);
      } else {
        setPublishResultSlug(res.slug);
        const pubUrl = `${window.location.origin}/#/i/${res.slug}`;
        QRCode.toDataURL(pubUrl, { width: 250, margin: 2 }).then(url => setQrCodeUrl(url));
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
      }
    } catch (err: any) {
      setPublishError(err.message || 'Gagal mempublikasikan undangan');
    } finally {
      setPublishing(false);
    }
  };

  const getShareLink = (guestName: string) => {
    if (publishResultSlug) {
      return `${window.location.origin}/#/i/${publishResultSlug}?to=${encodeURIComponent(guestName)}`;
    }
    return getShareableInvitationUrl(data, guestName);
  };

  const handleCopyLink = (guestName: string) => {
    const link = getShareLink(guestName);
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const shareText = `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:\n\n*${data.groom.nickname} & ${data.bride.nickname}*\n\nHari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}\n\nInfo selengkapnya & RSVP dapat diakses melalui link undangan berikut:\n${getShareLink(data.guestName)}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami apabila berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`;

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      {/* 1. Publishing & Public URL Generator */}
      <div className="bg-slate-900/90 p-5 rounded-3xl border border-sky-500/30 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-400" /> Sistem Publikasi &amp; Tautan Unik Public (/i/:slug)
          </h3>
          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold border border-sky-500/30">
            {publishResultSlug ? 'Published Live' : 'Draft Mode'}
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Publikasikan undangan Anda agar dapat diakses publik melalui tautan ringkas dan aman dengan statistik pengunjung real-time.
        </p>

        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-sky-200 block">Kustom Slug URL (Contoh: andi-sarah-wedding)</label>
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-mono text-[11px] bg-slate-950 px-3 py-2.5 rounded-xl border border-slate-800">
              {window.location.origin}/#/i/
            </span>
            <input
              type="text"
              value={slugInput}
              onChange={(e) => setSlugInput(e.target.value)}
              placeholder="andi-sarah-wedding"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-sky-500"
            />
            <button
              onClick={handlePublish}
              disabled={publishing}
              className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold rounded-xl transition shadow flex items-center gap-1.5 shrink-0 disabled:opacity-50"
            >
              {publishing ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Publikasikan</span>
                </>
              )}
            </button>
          </div>
          {publishError && <p className="text-rose-400 text-[11px]">{publishError}</p>}
        </div>

        {publishResultSlug && (
          <div className="bg-sky-950/30 border border-sky-500/40 p-4 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-sky-300 text-xs flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" /> Undangan Berhasil Dipublikasikan!
              </span>
              <a
                href={`/#/i/${publishResultSlug}`}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-[11px] font-semibold flex items-center gap-1 transition"
              >
                <span>Buka Public Page</span> <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-sky-200 select-all">
              {window.location.origin}/#/i/{publishResultSlug}
            </div>
          </div>
        )}
      </div>

      {/* 2. Analytics Dashboard Section */}
      {analytics && (
        <div className="bg-slate-900/80 p-5 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
            <BarChart3 className="w-4 h-4 text-sky-400" /> Analitik &amp; Statistik Pengunjung
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 font-medium">Total Views</div>
              <div className="text-xl font-bold text-white mt-1">{analytics.totalViews}</div>
            </div>
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 font-medium">Pengunjung Unik</div>
              <div className="text-xl font-bold text-sky-400 mt-1">{analytics.uniqueVisitors}</div>
            </div>
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1"><Smartphone className="w-3 h-3" /> Mobile</div>
              <div className="text-lg font-bold text-emerald-400 mt-1">{analytics.devices.mobile}</div>
            </div>
            <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-center">
              <div className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1"><Laptop className="w-3 h-3" /> Desktop</div>
              <div className="text-lg font-bold text-amber-400 mt-1">{analytics.devices.desktop}</div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Share & Social Media Broadcast Section */}
      <div className="bg-slate-900/80 p-5 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
          <Share2 className="w-4 h-4 text-sky-400" /> Bagikan &amp; Saluran Media Sosial
        </h3>

        <div className="space-y-2">
          <label className="text-[11px] font-semibold text-sky-200 block">Nama Tamu Undangan (Personalisasi)</label>
          <input
            type="text"
            value={data.guestName}
            onChange={(e) => onChange({ ...data, guestName: e.target.value })}
            placeholder="Contoh: Bapak Andi & Keluarga"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 font-medium focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold text-sky-200">Tautan Khusus Tamu</label>
            <button
              onClick={() => handleCopyLink(data.guestName)}
              className="text-xs text-sky-400 hover:underline flex items-center gap-1 font-semibold"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? 'Disalin!' : 'Salin Tautan'}
            </button>
          </div>
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl font-mono text-[11px] text-sky-300 break-all select-all">
            {getShareLink(data.guestName)}
          </div>
        </div>

        {/* Multi-platform Share buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-semibold flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" /> WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getShareLink(data.guestName))}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 font-semibold flex items-center justify-center gap-2 transition"
          >
            <Facebook className="w-4 h-4" /> Facebook
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(getShareLink(data.guestName))}&text=${encodeURIComponent('Pernikahan ' + data.groom.fullName + ' & ' + data.bride.fullName)}`}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 font-semibold flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" /> Telegram
          </a>
          <a
            href={`mailto:?subject=${encodeURIComponent('Undangan Pernikahan ' + data.groom.fullName + ' & ' + data.bride.fullName)}&body=${encodeURIComponent(shareText)}`}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold flex items-center justify-center gap-2 transition"
          >
            <Mail className="w-4 h-4" /> Email
          </a>
        </div>
      </div>
    </div>
  );
};
