import React from 'react';
import { InvitationData } from '../../types';
import { getShareableInvitationUrl } from '../../utils/urlState';
import { Share2, Copy, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EditorTabShareProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
}

export const EditorTabShare: React.FC<EditorTabShareProps> = ({ data, onChange }) => {
  const getShareLink = (guestName: string) => {
    return getShareableInvitationUrl(data, guestName);
  };

  const handleCopyLink = (guestName: string) => {
    const link = getShareLink(guestName);
    navigator.clipboard.writeText(link);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
    alert('Link undangan khusus tamu berhasil disalin!');
  };

  const handleWhatsAppShare = (guestName: string) => {
    const link = getShareLink(guestName);
    const message = `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang *${guestName}* untuk menghadiri acara pernikahan kami:\n\n*${data.groom.nickname} & ${data.bride.nickname}*\n\nHari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}\n\nInfo selengkapnya & konfirmasi kehadiran (RSVP) dapat diakses melalui link undangan berikut:\n${link}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Share2 className="w-4 h-4 text-sky-400" /> Kirim Undangan & Personalisasi Tamu
        </h3>
        <p className="text-[11px] text-slate-400">
          Masukkan nama tamu undangan di bawah ini untuk menghasilkan tautan khusus yang langsung menyapa nama tamu saat tautan dibuka.
        </p>

        <div>
          <label className="text-[11px] font-semibold text-sky-200 block mb-1">Nama Tamu Undangan</label>
          <input
            type="text"
            value={data.guestName}
            onChange={(e) => onChange({ ...data, guestName: e.target.value })}
            placeholder="Contoh: Bapak Andi & Keluarga"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 font-medium"
          />
        </div>

        {/* Share Link Preview */}
        <div className="space-y-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
          <label className="text-[11px] font-semibold text-sky-200 block">Tautan Undangan Khusus Tamu Ini:</label>
          <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-[11px] font-mono text-sky-300 break-all select-all">
            {getShareLink(data.guestName)}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => handleCopyLink(data.guestName)}
              className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition shadow"
            >
              <Copy className="w-3.5 h-3.5" /> Salin Tautan
            </button>
            <button
              onClick={() => handleWhatsAppShare(data.guestName)}
              className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition shadow"
            >
              <Send className="w-3.5 h-3.5" /> Kirim WhatsApp
            </button>
          </div>
        </div>

        {/* Text Template */}
        <div className="space-y-2 pt-2">
          <label className="text-[11px] font-semibold text-sky-200">Format Teks Undangan WhatsApp</label>
          <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-[11px] text-slate-300 font-mono whitespace-pre-line leading-relaxed select-all">
{`Assalamu'alaikum Warahmatullahi Wabarakatuh.

Tanpa mengurangi rasa hormat, perkenankan kami mengundang *${data.guestName}* untuk menghadiri acara pernikahan kami:

*${data.groom.nickname} & ${data.bride.nickname}*

Hari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}

Info selengkapnya & RSVP dapat diakses melalui link undangan berikut:
${getShareLink(data.guestName)}

Merupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.

Wassalamu'alaikum Warahmatullahi Wabarakatuh.`}
          </div>
          <button
            onClick={() => {
              const link = getShareLink(data.guestName);
              const message = `Assalamu'alaikum Warahmatullahi Wabarakatuh.\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang *${data.guestName}* untuk menghadiri acara pernikahan kami:\n\n*${data.groom.nickname} & ${data.bride.nickname}*\n\nHari/Tanggal: ${data.akad.dayName}, ${data.akad.dateString}\n\nInfo selengkapnya & RSVP dapat diakses melalui link undangan berikut:\n${link}\n\nMerupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`;
              navigator.clipboard.writeText(message);
              confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
              alert('Format teks WhatsApp berhasil disalin!');
            }}
            className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition shadow"
          >
            <Copy className="w-3.5 h-3.5" /> Salin Format Teks WhatsApp Saja
          </button>
        </div>
      </div>
    </div>
  );
};
