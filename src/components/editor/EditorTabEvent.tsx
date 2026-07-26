import React from 'react';
import { InvitationData } from '../../types';
import { Calendar, BookOpen } from 'lucide-react';

interface EditorTabEventProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
}

export const EditorTabEvent: React.FC<EditorTabEventProps> = ({ data, onChange }) => {
  return (
    <div className="space-y-6 text-slate-200 text-xs">
      {/* Akad Nikah */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Calendar className="w-4 h-4 text-sky-400" /> Waktu & Tempat Akad Nikah
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Hari (Contoh: Sabtu)</label>
            <input
              type="text"
              value={data.akad.dayName}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, dayName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Tanggal Lengkap</label>
            <input
              type="text"
              value={data.akad.dateString}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, dateString: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Jam / Pukul</label>
            <input
              type="text"
              value={data.akad.timeString}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, timeString: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Tempat / Gedung / Masjid</label>
            <input
              type="text"
              value={data.akad.venueName}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, venueName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Alamat Lengkap</label>
            <input
              type="text"
              value={data.akad.address}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, address: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Link Google Maps (URL / Share Link)</label>
            <input
              type="text"
              value={data.akad.mapsUrl}
              onChange={(e) => onChange({ ...data, akad: { ...data.akad, mapsUrl: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Resepsi Pernikahan */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Calendar className="w-4 h-4 text-sky-400" /> Waktu & Tempat Resepsi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Hari</label>
            <input
              type="text"
              value={data.resepsi.dayName}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, dayName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Tanggal Lengkap</label>
            <input
              type="text"
              value={data.resepsi.dateString}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, dateString: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Jam / Pukul</label>
            <input
              type="text"
              value={data.resepsi.timeString}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, timeString: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Tempat / Gedung</label>
            <input
              type="text"
              value={data.resepsi.venueName}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, venueName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Alamat Lengkap</label>
            <input
              type="text"
              value={data.resepsi.address}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, address: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Link Google Maps</label>
            <input
              type="text"
              value={data.resepsi.mapsUrl}
              onChange={(e) => onChange({ ...data, resepsi: { ...data.resepsi, mapsUrl: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>
      </div>

      {/* Quran Verse */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <BookOpen className="w-4 h-4 text-sky-400" /> Ayat Suci / Kutipan Islami
        </h3>
        <div className="space-y-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Surat / Sumber</label>
            <input
              type="text"
              value={data.quranVerse.surahName}
              onChange={(e) => onChange({ ...data, quranVerse: { ...data.quranVerse, surahName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Teks Arab</label>
            <textarea
              rows={3}
              value={data.quranVerse.arabicText}
              onChange={(e) => onChange({ ...data, quranVerse: { ...data.quranVerse, arabicText: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 font-serif text-right focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Terjemahan Indonesia</label>
            <textarea
              rows={3}
              value={data.quranVerse.translationId}
              onChange={(e) => onChange({ ...data, quranVerse: { ...data.quranVerse, translationId: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
