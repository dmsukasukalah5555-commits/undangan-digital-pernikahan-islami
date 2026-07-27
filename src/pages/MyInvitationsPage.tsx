import React, { useState } from 'react';
import { useInvitations } from '../hooks/useInvitations';
import { useAuth } from '../auth/AuthContext';
import {
  Heart,
  Plus,
  Copy,
  Archive,
  Trash2,
  ExternalLink,
  Edit3,
  RotateCcw,
  Sparkles,
  LogOut,
  FolderOpen,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const MyInvitationsPage: React.FC = () => {
  const { user, signOut } = useAuth();
  const {
    invitations,
    activeInvitation,
    setActiveInvitation,
    loading,
    saveStatus,
    createNew,
    duplicate,
    setStatus,
    remove
  } = useInvitations();

  const [filterTab, setFilterTab] = useState<'active' | 'archived' | 'trash'>('active');

  const filteredInvs = invitations.filter(inv => {
    if (filterTab === 'active') return inv.status === 'active' || !inv.status;
    return inv.status === filterTab;
  });

  const handleLogout = async () => {
    await signOut();
    window.location.hash = '#/login';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Heart className="w-5 h-5 fill-white/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white font-serif tracking-wide">
                  Daftar Undangan Saya (My Invitations)
                </h1>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  saveStatus === 'Saving...'
                    ? 'bg-amber-950 text-amber-300 border-amber-800'
                    : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                }`}>
                  {saveStatus}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Pengguna: <span className="text-sky-300 font-medium">{user?.name || user?.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={async () => {
                await createNew('Undangan Pernikahan Baru');
                window.location.hash = '#/';
              }}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold text-xs flex items-center gap-1.5 shadow transition"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Undangan Baru</span>
            </button>

            <a
              href="#/dashboard"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center gap-1.5 transition"
            >
              Dashboard
            </a>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition"
              title="Keluar"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-sky-950/60 border border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-semibold text-[11px] border border-sky-500/30">
              SaaS Supabase Persistent Cloud DB
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Kelola Semua Portofolio Undangan Digital Anda
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Setiap undangan terisolasi dengan aman menggunakan Row Level Security (RLS), dilindungi autentikasi ketat, dan fitur auto-save real-time.
            </p>
          </div>
          <button
            onClick={async () => {
              const rec = await createNew('Undangan Pernikahan Spesial');
              if (rec) window.location.hash = '#/';
            }}
            className="px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-xl shadow-sky-600/30 transition shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Buat Proyek Baru Sekarang</span>
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setFilterTab('active')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              filterTab === 'active'
                ? 'bg-sky-600 text-white shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Aktif ({invitations.filter(i => i.status === 'active' || !i.status).length})
          </button>
          <button
            onClick={() => setFilterTab('archived')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              filterTab === 'archived'
                ? 'bg-sky-600 text-white shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Arsip ({invitations.filter(i => i.status === 'archived').length})
          </button>
          <button
            onClick={() => setFilterTab('trash')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
              filterTab === 'trash'
                ? 'bg-sky-600 text-white shadow'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Tempat Sampah ({invitations.filter(i => i.status === 'trash').length})
          </button>
        </div>

        {/* Invitations Grid */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-400">
            <div className="w-8 h-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
            <p className="text-xs">Memuat daftar undangan...</p>
          </div>
        ) : filteredInvs.length === 0 ? (
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-500 mx-auto">
              <FolderOpen className="w-7 h-7" />
            </div>
            <div className="space-y-1 max-w-sm mx-auto">
              <h3 className="font-semibold text-white text-sm">Tidak ada undangan di kategori ini</h3>
              <p className="text-xs text-slate-400">Mulai buat undangan pernikahan digital pertama Anda dengan menekan tombol di bawah.</p>
            </div>
            <button
              onClick={async () => {
                await createNew('Undangan Pernikahan Utama');
                window.location.hash = '#/';
              }}
              className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Buat Undangan Baru
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredInvs.map((inv) => {
              const groomName = inv.json_data?.groom?.fullName || 'Mempelai Pria';
              const brideName = inv.json_data?.bride?.fullName || 'Mempelai Wanita';
              const weddingDate = inv.json_data?.akad?.date || 'Tanggal Belum Diatur';

              return (
                <div
                  key={inv.id}
                  className="bg-slate-900/80 border border-slate-800 hover:border-sky-500/50 rounded-3xl p-5 flex flex-col justify-between gap-5 transition-all shadow-xl group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                        inv.status === 'archived'
                          ? 'bg-amber-950/50 text-amber-300 border-amber-800/80'
                          : inv.status === 'trash'
                          ? 'bg-rose-950/50 text-rose-300 border-rose-800/80'
                          : 'bg-emerald-950/50 text-emerald-300 border-emerald-800/80'
                      }`}>
                        {inv.status || 'active'}
                      </span>
                      <span className="text-[10px] text-slate-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3" /> {new Date(inv.updated_at).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-white text-sm group-hover:text-sky-300 transition line-clamp-1">
                        {inv.title}
                      </h3>
                      <p className="text-xs font-serif text-sky-200">
                        {groomName} &amp; {brideName}
                      </p>
                      <p className="text-[11px] text-slate-400 pt-1">
                        📅 {weddingDate}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setActiveInvitation(inv);
                          window.location.hash = '#/';
                        }}
                        className="flex-1 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition shadow"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Buka Studio
                      </button>

                      <a
                        href="#/?mode=view"
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-1 transition"
                        title="Preview"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* Secondary Management buttons */}
                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      <button
                        onClick={() => duplicate(inv.id)}
                        className="text-slate-400 hover:text-sky-300 flex items-center gap-1 transition"
                        title="Duplikat Undangan"
                      >
                        <Copy className="w-3.5 h-3.5" /> Duplikat
                      </button>

                      {inv.status === 'trash' ? (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setStatus(inv.id, 'active')}
                            className="text-emerald-400 hover:underline flex items-center gap-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Pulihkan
                          </button>
                          <button
                            onClick={() => remove(inv.id)}
                            className="text-rose-400 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Hapus Permanen
                          </button>
                        </div>
                      ) : inv.status === 'archived' ? (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setStatus(inv.id, 'active')}
                            className="text-sky-400 hover:underline flex items-center gap-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Aktifkan
                          </button>
                          <button
                            onClick={() => setStatus(inv.id, 'trash')}
                            className="text-rose-400 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Sampah
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setStatus(inv.id, 'archived')}
                            className="text-amber-400 hover:underline flex items-center gap-1"
                          >
                            <Archive className="w-3.5 h-3.5" /> Arsip
                          </button>
                          <button
                            onClick={() => setStatus(inv.id, 'trash')}
                            className="text-rose-400 hover:underline flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Buang
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500">
        <p>SaaS Wedding Invitation Platform • Supabase RLS Secured &amp; Persistent Database</p>
      </footer>
    </div>
  );
};

export default MyInvitationsPage;
