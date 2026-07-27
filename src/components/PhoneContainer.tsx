import React, { useState, useRef, useEffect, useMemo } from 'react';
import { InvitationData } from '../types';
import { ISLAMIC_AUDIO_TRACKS, getTrackByUrl } from '../data/audioTracks';
import { DecorativeFrame } from './common/DecorativeFrame';
import { Slide1Cover } from './slides/Slide1Cover';
import { Slide2Salam } from './slides/Slide2Salam';
import { Slide3Bride } from './slides/Slide3Bride';
import { Slide4Groom } from './slides/Slide4Groom';
import { Slide5Akad } from './slides/Slide5Akad';
import { Slide6Resepsi } from './slides/Slide6Resepsi';
import { Slide7Gallery } from './slides/Slide7Gallery';
import { Slide8Location } from './slides/Slide8Location';
import { Slide9GiftRSVP } from './slides/Slide9GiftRSVP';
import { Slide10Doa } from './slides/Slide10Doa';
import { Slide11Closing } from './slides/Slide11Closing';

import {
  Volume2,
  VolumeX,
  Volume1,
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Music,
  Radio,
  Check,
  X,
  Upload
} from 'lucide-react';

interface PhoneContainerProps {
  data: InvitationData;
  activeSlideIndex: number;
  onSlideChange: (index: number) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onDataChange?: (newData: InvitationData) => void;
}

export const PhoneContainer: React.FC<PhoneContainerProps> = ({
  data,
  activeSlideIndex,
  onSlideChange,
  isFullscreen = false,
  onToggleFullscreen,
  onDataChange,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [showVolumePopover, setShowVolumePopover] = useState(false);
  const [showTrackModal, setShowTrackModal] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [autoPlayStories, setAutoPlayStories] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentTrack = getTrackByUrl(data.bgMusicUrl);

  // Auto Play Stories Timer
  useEffect(() => {
    let timer: any;
    if (autoPlayStories && isOpened) {
      timer = setInterval(() => {
        onSlideChange((activeSlideIndex + 1) % 11);
      }, 6000);
    }
    return () => clearInterval(timer);
  }, [autoPlayStories, activeSlideIndex, isOpened, onSlideChange]);

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Sync music URL change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = data.bgMusicUrl;
      if (isPlayingAudio) {
        audioRef.current.play().catch((e) => console.log('Autoplay audio err:', e));
      }
    }
  }, [data.bgMusicUrl]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlayingAudio) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch((e) => console.log('Audio error:', e));
    }
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setAutoPlayStories(true);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = isMuted ? 0 : volume;
      const promise = audioRef.current.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsPlayingAudio(true);
          })
          .catch((err) => {
            console.log('Audio autoplay prevented by browser:', err);
            setIsPlayingAudio(false);
          });
      }
    }
    onSlideChange(1); // Move to Slide 2 (Salam)
  };

  const handleSelectTrack = (trackUrl: string) => {
    if (onDataChange) {
      onDataChange({
        ...data,
        bgMusicUrl: trackUrl,
      });
    }
    if (audioRef.current) {
      audioRef.current.src = trackUrl;
      audioRef.current
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {});
    }
    setShowTrackModal(false);
  };

  const handleCustomAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const resultUrl = reader.result as string;
        handleSelectTrack(resultUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const slides = useMemo(() => [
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
  ], [data, isOpened]);

  return (
    <div className={`relative flex flex-col items-center justify-center transition-all ${isFullscreen ? 'w-full h-full' : 'max-w-[390px] w-full h-[780px]'}`}>
      {/* Background Audio Player Element */}
      <audio ref={audioRef} src={data.bgMusicUrl} loop preload="auto" playsInline />

      {/* Smartphone Outer Shell */}
      <div
        ref={containerRef}
        className={`relative w-full h-full bg-slate-950 overflow-hidden shadow-2xl transition-all ${
          isFullscreen ? 'rounded-none' : 'rounded-[44px] border-[10px] border-slate-800 ring-1 ring-slate-700/50'
        }`}
      >
        {/* Top Notch / Dynamic Island */}
        {!isFullscreen && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-40 w-28 h-4 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-700" />
            <div className="w-1.5 h-1.5 rounded-full bg-blue-900" />
          </div>
        )}

        {/* Story Progress Indicators */}
        <div className="absolute top-3 inset-x-3 z-30 flex items-center gap-1">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => onSlideChange(idx)}
              className="h-1 flex-1 rounded-full overflow-hidden bg-white/30 backdrop-blur-sm transition-all focus:outline-none"
            >
              <div
                className={`h-full bg-white transition-all duration-300 ${
                  idx === activeSlideIndex ? 'w-full bg-sky-300' : idx < activeSlideIndex ? 'w-full opacity-80' : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Persistent Audio Bar Controls (Top Left) */}
        <div className="absolute top-7 left-3 z-30 flex items-center gap-1.5">
          {/* Main Audio Pill */}
          <div className="flex items-center gap-1 p-1 pr-2 rounded-full glass-panel shadow-xl border border-white/40 text-blue-950 bg-white/85 backdrop-blur-md">
            {/* Play/Pause Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-1.5 rounded-full transition-transform active:scale-90 flex items-center justify-center ${
                isPlayingAudio ? 'bg-gradient-to-tr from-blue-600 to-sky-400 text-white shadow-md' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
              title={isPlayingAudio ? 'Jeda Musik Latar' : 'Putar Musik Latar'}
            >
              {isPlayingAudio ? (
                <div className="relative flex items-center justify-center">
                  <Pause className="w-3.5 h-3.5" />
                  <span className="absolute -inset-1 rounded-full border border-sky-400 animate-ping opacity-40" />
                </div>
              ) : (
                <Play className="w-3.5 h-3.5 ml-0.5" />
              )}
            </button>

            {/* Track Info Badge / Open Selector */}
            <button
              onClick={() => setShowTrackModal(true)}
              className="flex items-center gap-1 text-[10px] font-semibold text-slate-800 hover:text-blue-700 transition-colors max-w-[100px] truncate"
              title="Pilih Musik Islami"
            >
              <Music className="w-3 h-3 text-blue-600 shrink-0" />
              <span className="truncate">{currentTrack.title}</span>
            </button>

            {/* Volume Popover Trigger */}
            <button
              onClick={() => setShowVolumePopover(!showVolumePopover)}
              className="p-1 rounded-full hover:bg-slate-200/80 text-slate-600 transition-colors"
              title="Pengaturan Volume"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
              ) : volume < 0.5 ? (
                <Volume1 className="w-3.5 h-3.5 text-blue-600" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-blue-700" />
              )}
            </button>
          </div>

          {/* Volume Popup Slider */}
          {showVolumePopover && (
            <div className="absolute top-11 left-0 z-40 bg-slate-900/95 text-white p-3 rounded-2xl shadow-2xl border border-slate-700 backdrop-blur-lg flex items-center gap-2.5 w-44">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-sky-400" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(parseFloat(e.target.value));
                  if (isMuted) setIsMuted(false);
                }}
                className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-400"
              />
              <span className="text-[10px] font-mono text-slate-400 min-w-[24px]">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>
          )}
        </div>

        {/* Floating Quick Action Buttons (Top Right) */}
        <div className="absolute top-7 right-3 z-30 flex items-center gap-1.5">
          {/* Music Track Selector Button */}
          <button
            onClick={() => setShowTrackModal(true)}
            className="p-2 rounded-full glass-panel shadow-lg text-blue-950 bg-white/80 hover:bg-white transition-transform active:scale-90"
            title="Daftar Musik Islami"
          >
            <Radio className="w-4 h-4 text-blue-700" />
          </button>

          {/* Auto Story Slide Play */}
          <button
            onClick={() => setAutoPlayStories(!autoPlayStories)}
            className={`p-2 rounded-full glass-panel shadow-lg transition-transform active:scale-90 ${
              autoPlayStories ? 'bg-blue-600 text-white' : 'bg-white/80 text-slate-700'
            }`}
            title={autoPlayStories ? 'Jeda Auto Play' : 'Mulai Auto Story'}
          >
            {autoPlayStories ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-blue-700" />}
          </button>

          {/* Fullscreen Toggle */}
          {onToggleFullscreen && (
            <button
              onClick={onToggleFullscreen}
              className="p-2 rounded-full glass-panel shadow-lg text-blue-950 bg-white/80 transition-transform active:scale-90"
              title="Layar Penuh"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          )}
        </div>

        {/* Active Slide View */}
        <div className="relative w-full h-full overflow-hidden">
          <DecorativeFrame frameStyle={data.frameStyle || 'islamic-gold'} themePreset={data.themePreset}>
            {slides[activeSlideIndex]}
          </DecorativeFrame>
        </div>

        {/* Islamic Track Selector Modal Overlay (Inside Smartphone Frame) */}
        {showTrackModal && (
          <div className="absolute inset-0 z-50 bg-slate-950/85 backdrop-blur-md p-4 flex flex-col justify-end animate-fadeIn">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl p-4 space-y-3 text-white shadow-2xl max-h-[85%] flex flex-col">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-sky-400" />
                  <h3 className="text-xs font-bold font-serif-heading text-white">Pilih Musik Latar Islami</h3>
                </div>
                <button
                  onClick={() => setShowTrackModal(false)}
                  className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Tracks List */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1 hide-scrollbar">
                {ISLAMIC_AUDIO_TRACKS.map((track) => {
                  const isSelected = data.bgMusicUrl === track.url;
                  return (
                    <button
                      key={track.id}
                      onClick={() => handleSelectTrack(track.url)}
                      className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-blue-950/80 border-sky-400/80 shadow-md ring-1 ring-sky-400/40'
                          : 'bg-slate-800/60 border-slate-700/60 hover:bg-slate-800'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">{track.title}</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-sky-950 text-sky-300 font-mono border border-sky-800/50">
                            {track.genre}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 line-clamp-1">{track.description}</p>
                      </div>

                      {isSelected ? (
                        <div className="w-6 h-6 rounded-full bg-sky-400 text-slate-950 flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full bg-slate-700/50 text-slate-300 flex items-center justify-center shrink-0 hover:bg-sky-600 hover:text-white">
                          <Play className="w-3 h-3 ml-0.5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Upload Custom Audio File */}
              <div className="pt-2 border-t border-slate-800">
                <label className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5 text-sky-400" />
                  <span>Unggah File Lagu Sendiri (.mp3)</span>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleCustomAudioUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation Control Overlay */}
        <div className="absolute bottom-3 inset-x-4 z-30 flex justify-between items-center pointer-events-auto">
          <button
            onClick={() => onSlideChange(Math.max(0, activeSlideIndex - 1))}
            disabled={activeSlideIndex === 0}
            className="px-3 py-1.5 rounded-xl glass-panel text-[11px] font-medium text-blue-950 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 shadow-md hover:bg-white transition-all"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          <span className="text-[10px] font-bold text-white/90 bg-slate-900/80 px-2.5 py-1 rounded-full backdrop-blur-md">
            Slide {activeSlideIndex + 1} / {slides.length}
          </span>

          <button
            onClick={() => onSlideChange(Math.min(slides.length - 1, activeSlideIndex + 1))}
            disabled={activeSlideIndex === slides.length - 1}
            className="px-3 py-1.5 rounded-xl glass-panel text-[11px] font-medium text-blue-950 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 shadow-md hover:bg-white transition-all"
          >
            <span>Next</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

