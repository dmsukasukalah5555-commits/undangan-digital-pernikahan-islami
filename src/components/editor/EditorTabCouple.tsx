import React from 'react';
import { InvitationData } from '../../types';
import { compressImageFile } from '../../utils/imageCompressor';
import { Users, Upload } from 'lucide-react';

interface EditorTabCoupleProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
  uploadStatus: string | null;
  setUploadStatus: (status: string | null) => void;
}

export const EditorTabCouple: React.FC<EditorTabCoupleProps> = ({
  data,
  onChange,
  setUploadStatus,
}) => {
  const handlePhotoUpload = async (file: File, type: 'groom' | 'bride' | 'cover') => {
    try {
      setUploadStatus('Mengompresi & mengunggah foto...');
      const compressed = await compressImageFile(file, 800, 800, 0.8);
      if (type === 'groom') {
        onChange({
          ...data,
          groom: { ...data.groom, photoUrl: compressed },
        });
      } else if (type === 'bride') {
        onChange({
          ...data,
          bride: { ...data.bride, photoUrl: compressed },
        });
      } else if (type === 'cover') {
        onChange({
          ...data,
          coverPhotoUrl: compressed,
        });
      }
      setUploadStatus('Foto berhasil diunggah!');
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Gagal mengunggah foto.');
      setUploadStatus(null);
    }
  };

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      {/* Cover / Main Photo */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm">
          <Users className="w-4 h-4 text-sky-400" /> Foto Sampul Utama
        </h3>
        <div className="flex items-center gap-4">
          <img
            src={data.coverPhotoUrl}
            alt="Cover"
            className="w-16 h-16 rounded-xl object-cover border border-slate-700 shadow"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 space-y-2">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handlePhotoUpload(f, 'cover');
              }}
              className="w-full text-[11px] text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-sky-600 file:text-white hover:file:bg-sky-700 cursor-pointer"
            />
            <p className="text-[10px] text-slate-400">Rekomendasi rasio portrait atau persegi.</p>
          </div>
        </div>
      </div>

      {/* Groom Profile */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 text-sm border-b border-slate-800 pb-2">
          Mempelai Pria (Pengantin Pria)
        </h3>
        <div className="flex items-center gap-4">
          <img
            src={data.groom.photoUrl}
            alt="Groom"
            className="w-14 h-14 rounded-full object-cover border border-slate-700 shadow"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1">
            <label className="text-[11px] text-slate-400 block mb-1">Foto Mempelai Pria</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handlePhotoUpload(f, 'groom');
              }}
              className="w-full text-[11px] text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700 cursor-pointer"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Lengkap & Gelar</label>
            <input
              type="text"
              value={data.groom.fullName}
              onChange={(e) => onChange({ ...data, groom: { ...data.groom, fullName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Panggilan</label>
            <input
              type="text"
              value={data.groom.nickname}
              onChange={(e) => onChange({ ...data, groom: { ...data.groom, nickname: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Ayah</label>
            <input
              type="text"
              value={data.groom.fatherName}
              onChange={(e) => onChange({ ...data, groom: { ...data.groom, fatherName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Ibu</label>
            <input
              type="text"
              value={data.groom.motherName}
              onChange={(e) => onChange({ ...data, groom: { ...data.groom, motherName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Bio / Kutipan Singkat Pria</label>
            <textarea
              rows={2}
              value={data.groom.bio || ''}
              onChange={(e) => onChange({ ...data, groom: { ...data.groom, bio: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>
        </div>
      </div>

      {/* Bride Profile */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 text-sm border-b border-slate-800 pb-2">
          Mempelai Wanita (Pengantin Wanita)
        </h3>
        <div className="flex items-center gap-4">
          <img
            src={data.bride.photoUrl}
            alt="Bride"
            className="w-14 h-14 rounded-full object-cover border border-slate-700 shadow"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1">
            <label className="text-[11px] text-slate-400 block mb-1">Foto Mempelai Wanita</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handlePhotoUpload(f, 'bride');
              }}
              className="w-full text-[11px] text-slate-400 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700 cursor-pointer"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Lengkap & Gelar</label>
            <input
              type="text"
              value={data.bride.fullName}
              onChange={(e) => onChange({ ...data, bride: { ...data.bride, fullName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Panggilan</label>
            <input
              type="text"
              value={data.bride.nickname}
              onChange={(e) => onChange({ ...data, bride: { ...data.bride, nickname: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Ayah</label>
            <input
              type="text"
              value={data.bride.fatherName}
              onChange={(e) => onChange({ ...data, bride: { ...data.bride, fatherName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div>
            <label className="text-[11px] text-slate-400 block mb-1">Nama Ibu</label>
            <input
              type="text"
              value={data.bride.motherName}
              onChange={(e) => onChange({ ...data, bride: { ...data.bride, motherName: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-[11px] text-slate-400 block mb-1">Bio / Kutipan Singkat Wanita</label>
            <textarea
              rows={2}
              value={data.bride.bio || ''}
              onChange={(e) => onChange({ ...data, bride: { ...data.bride, bio: e.target.value } })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
