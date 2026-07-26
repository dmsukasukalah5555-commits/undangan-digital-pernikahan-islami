import React, { useState, useRef, useEffect } from 'react';
import { InvitationData } from '../../types';
import { ISLAMIC_AUDIO_TRACKS, getTrackByUrl } from '../../data/audioTracks';
import { Music, Radio, Upload, Check, Play, Pause, Volume2 } from 'lucide-react';

interface EditorTabMusicProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
  uploadStatus: string | null;
  setUploadStatus: (status: string | null) => void;
}

export const EditorTabMusic: React.FC<EditorTabMusicProps> = ({
  data,
  onChange,
  uploadStatus,
  setUploadStatus,
}) => {
  const currentTrack = getTrackByUrl(data.bgMusicUrl);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    previewAudioRef.current = new Audio(data.bgMusicUrl);
    previewAudioRef.current.loop = true;
    previewAudioRef.current.onended = () => setIsPlayingPreview(false);

    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
        previewAudioRef.current = null;
      }
    };
  }, [data.bgMusicUrl]);

  const togglePreview = () => {
    if (!previewAudioRef.current) return;
    if (isPlayingPreview) {
      previewAudioRef.current.pause();
      setIsPlayingPreview(false);
    } else {
      previewAudioRef.current.play().then(() => {
        setIsPlayingPreview(true);
      }).catch(err => {
        console.warn('Audio preview play blocked or error:', err);
        alert('Gagal memutar audio preview. Periksa URL atau sumber file.');
      });
    }
  };

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm border-b border-slate-800 pb-2">
          <Music className="w-4 h-4 text-sky-400" /> Musik Latar Undangan (Background Music)
        </h3>
        <p className="text-[11px] text-slate-400">
          Musik latar akan diputar secara otomatis saat tamu membuka undangan (sesuai kebijakan browser).
        </p>

        {/* Current Active Music Card with Test Play Button */}
        <div className="p-3 bg-sky-950/40 border border-sky-800/60 rounded-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-600/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Radio className={`w-4 h-4 ${isPlayingPreview ? 'animate-spin text-sky-300' : 'animate-pulse'}`} />
            </div>
            <div>
              <div className="font-semibold text-slate-100 text-xs">{currentTrack.title}</div>
              <div className="text-[10px] text-sky-300/80">{currentTrack.genre}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={togglePreview}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition shadow ${
                isPlayingPreview
                  ? 'bg-amber-600 hover:bg-amber-700 text-white animate-pulse'
                  : 'bg-sky-600 hover:bg-sky-700 text-white'
              }`}
            >
              {isPlayingPreview ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Stop Tes
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" /> Tes Putar Musik
                </>
              )}
            </button>
          </div>
        </div>

        {/* Local Upload */}
        <div className="space-y-2 pt-2">
          <label className="text-[11px] text-slate-400 block">Unggah MP3 Kustom dari Komputer/HP (Maks. 5MB)</label>
          <input
            type="file"
            accept="audio/mp3,audio/mpeg,audio/wav,audio/ogg,audio/m4a,audio/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;

              if (file.size > 5 * 1024 * 1024) {
                alert('Ukuran file musik terlalu besar (Maksimal 5MB). Silakan gunakan file MP3 yang lebih kecil.');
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
          {uploadStatus && <p className="text-[11px] text-sky-400 font-medium">{uploadStatus}</p>}
        </div>

        {/* Preset Tracks List */}
        <div className="space-y-2 pt-3 border-t border-slate-800">
          <label className="text-[11px] font-semibold text-slate-300 block">Pilihan Musik Islami & Syahdu</label>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {ISLAMIC_AUDIO_TRACKS.map((track) => {
              const isSelected = data.bgMusicUrl === track.url;
              return (
                <div
                  key={track.id}
                  onClick={() => {
                    onChange({ ...data, bgMusicUrl: track.url });
                    setIsPlayingPreview(false);
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-sky-500 bg-sky-950/40 ring-1 ring-sky-500/30'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="font-medium text-slate-100 text-xs">{track.title}</div>
                    <div className="text-[10px] text-slate-400">{track.description}</div>
                  </div>
                  {isSelected ? (
                    <div className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center text-white shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-slate-700 flex items-center justify-center text-slate-500 shrink-0">
                      <Music className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Direct URL Input */}
        <div className="pt-2">
          <label className="text-[11px] text-slate-400 block mb-1">Atau Masukkan Direct URL MP3 Publik</label>
          <input
            type="url"
            value={data.bgMusicUrl.startsWith('data:') ? '' : data.bgMusicUrl}
            onChange={(e) => onChange({ ...data, bgMusicUrl: e.target.value })}
            placeholder="https://example.com/audio.mp3"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 font-mono"
          />
        </div>
      </div>
    </div>
  );
};
