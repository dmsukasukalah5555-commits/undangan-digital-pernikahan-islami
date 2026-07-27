import React, { useState } from 'react';
import { InvitationData } from '../types';
import { EditorTabCouple } from './editor/EditorTabCouple';
import { EditorTabEvent } from './editor/EditorTabEvent';
import { EditorTabTheme } from './editor/EditorTabTheme';
import { EditorTabMusic } from './editor/EditorTabMusic';
import { EditorTabGallery } from './editor/EditorTabGallery';
import { EditorTabShare } from './editor/EditorTabShare';
import {
  Users,
  Calendar,
  Image as ImageIcon,
  Share2,
  RotateCcw,
  Music,
  Palette,
  Sparkles
} from 'lucide-react';

interface EditorPanelProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
  activeSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onResetDefault: () => void;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  onChange,
  onResetDefault,
}) => {
  const [activeTab, setActiveTab] = useState<'couple' | 'theme' | 'event' | 'music' | 'gallery' | 'share'>('couple');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const tabs = [
    { id: 'couple', label: 'Mempelai', icon: Users },
    { id: 'event', label: 'Acara & Ayat', icon: Calendar },
    { id: 'theme', label: 'Tema & Bingkai', icon: Palette },
    { id: 'music', label: 'Musik Latar', icon: Music },
    { id: 'gallery', label: 'Galeri Foto', icon: ImageIcon },
    { id: 'share', label: 'Publikasi & Tamu', icon: Share2 },
  ] as const;

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden border-l border-slate-800">
      {/* Editor Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white tracking-wide">Studio Editor Undangan</h2>
            <p className="text-[10px] text-slate-400">Sesuaikan data, tema, musik, & bingkai undangan</p>
          </div>
        </div>
        <button
          onClick={onResetDefault}
          className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-[11px] font-medium flex items-center gap-1.5 transition shadow"
          title="Reset ke Data Default"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex overflow-x-auto no-scrollbar bg-slate-900 border-b border-slate-800 px-2 py-2 gap-1.5 shrink-0">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5">
        {activeTab === 'couple' && (
          <EditorTabCouple data={data} onChange={onChange} uploadStatus={uploadStatus} setUploadStatus={setUploadStatus} />
        )}
        {activeTab === 'event' && (
          <EditorTabEvent data={data} onChange={onChange} />
        )}
        {activeTab === 'theme' && (
          <EditorTabTheme data={data} onChange={onChange} />
        )}
        {activeTab === 'music' && (
          <EditorTabMusic data={data} onChange={onChange} uploadStatus={uploadStatus} setUploadStatus={setUploadStatus} />
        )}
        {activeTab === 'gallery' && (
          <EditorTabGallery data={data} onChange={onChange} setUploadStatus={setUploadStatus} />
        )}
        {activeTab === 'share' && (
          <EditorTabShare data={data} onChange={onChange} />
        )}
      </div>
    </div>
  );
};
