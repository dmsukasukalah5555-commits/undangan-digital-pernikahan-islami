import React from 'react';
import { InvitationData, GalleryPhoto } from '../../types';
import { compressImageFile } from '../../utils/imageCompressor';
import { Image as ImageIcon, Trash2, Plus } from 'lucide-react';

interface EditorTabGalleryProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
  setUploadStatus: (status: string | null) => void;
}

export const EditorTabGallery: React.FC<EditorTabGalleryProps> = ({ data, onChange, setUploadStatus }) => {
  const handleAddGalleryPhoto = async (file: File) => {
    try {
      setUploadStatus('Mengompresi foto galeri...');
      const compressed = await compressImageFile(file, 800, 800, 0.8);
      const newPhoto: GalleryPhoto = {
        id: `gal-${Date.now()}`,
        url: compressed,
        caption: 'Momen Bahagia Kami',
        aspectRatio: 'portrait',
      };
      onChange({
        ...data,
        gallery: [...data.gallery, newPhoto],
      });
      setUploadStatus('Foto galeri ditambahkan!');
      setTimeout(() => setUploadStatus(null), 3000);
    } catch (err: any) {
      alert(err.message || 'Gagal mengunggah foto galeri.');
      setUploadStatus(null);
    }
  };

  const handleRemovePhoto = (id: string) => {
    onChange({
      ...data,
      gallery: data.gallery.filter((item) => item.id !== id),
    });
  };

  const handleUpdateCaption = (id: string, caption: string) => {
    onChange({
      ...data,
      gallery: data.gallery.map((item) => (item.id === id ? { ...item, caption } : item)),
    });
  };

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <ImageIcon className="w-4 h-4 text-sky-400" /> Galeri Foto Kebersamaan
        </h3>
        <p className="text-[11px] text-slate-400">
          Tambahkan foto-foto pre-wedding atau momen spesial Anda. (Maksimal 6 foto disarankan).
        </p>

        {/* Upload Button */}
        <div>
          <label className="text-[11px] text-slate-400 block mb-1">Tambah Foto Baru dari Perangkat</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleAddGalleryPhoto(file);
              e.target.value = '';
            }}
            className="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:bg-sky-600 file:text-white hover:file:bg-sky-700 cursor-pointer"
          />
        </div>

        {/* List of Gallery Photos */}
        <div className="space-y-3 pt-2">
          {data.gallery.map((photo, index) => (
            <div key={photo.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-start gap-3">
              <img
                src={photo.url}
                alt={`Gallery ${index}`}
                className="w-16 h-16 rounded-xl object-cover border border-slate-800 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 space-y-2">
                <input
                  type="text"
                  value={photo.caption}
                  onChange={(e) => handleUpdateCaption(photo.id, e.target.value)}
                  placeholder="Keterangan foto..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                />
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>Foto #{index + 1}</span>
                  <button
                    onClick={() => handleRemovePhoto(photo.id)}
                    className="text-red-400 hover:text-red-300 flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
