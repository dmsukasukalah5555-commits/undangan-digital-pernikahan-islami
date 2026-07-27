import React from 'react';
import { useAuth } from '../auth/AuthContext';
import {
  Heart,
  LayoutDashboard,
  Sparkles,
  LogOut,
  ExternalLink,
  PlusCircle,
  Users,
  Calendar,
  Shield,
  CheckCircle2,
  FolderOpen,
  CreditCard,
  LayoutGrid,
  ShieldAlert
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { user, signOut, isSupabaseActive } = useAuth();

  const handleLogout = async () => {
    await signOut();
    window.location.hash = '#/login';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* SaaS Dashboard Navbar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Heart className="w-5 h-5 fill-white/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white font-serif tracking-wide">
                  Dashboard SaaS Undangan
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 text-[10px] font-bold border border-emerald-800/80">
                  {isSupabaseActive ? 'Supabase Connected' : 'Demo Active'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Selamat datang kembali, <span className="text-sky-300 font-medium">{user?.name || user?.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#/billing"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 transition border border-slate-700"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Billing</span>
            </a>
            <a
              href="#/marketplace"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 transition border border-slate-700"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Marketplace</span>
            </a>
            <a
              href="#/admin"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-semibold text-xs flex items-center gap-1.5 transition border border-slate-700"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </a>

            <a
              href="#/"
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs flex items-center gap-1.5 transition shadow"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Studio</span>
            </a>

            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition"
              title="Keluar / Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-sky-950/60 border border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-4 -bottom-6 text-blue-500/10 pointer-events-none">
            <Sparkles className="w-64 h-64" />
          </div>
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-semibold text-[11px] border border-sky-500/30">
              Paket SaaS Premium Aktif
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Pusat Kendali Undangan Digital Islami Eksklusif
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Kelola pernikahan Anda, sesuaikan 11 slide interaktif, pilih musik latar syahdu, dekorasi bingkai Islami, dan buat tautan khusus untuk setiap tamu undangan.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#/"
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-sky-500/20 transition"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Buat / Edit Undangan Baru</span>
              </a>
              <a
                href="#/my-invitations"
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-2 border border-slate-700 transition"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Kelola Daftar Undangan Saya</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <div className="text-slate-400 text-xs font-medium">Undangan Aktif</div>
              <div className="text-xl font-bold text-white mt-0.5">1 Proyek</div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-slate-400 text-xs font-medium">Status Akun SaaS</div>
              <div className="text-sm font-bold text-emerald-300 mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Terverifikasi
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="text-slate-400 text-xs font-medium">Sistem Keamanan</div>
              <div className="text-sm font-bold text-amber-300 mt-0.5">Supabase Auth / JWT</div>
            </div>
          </div>
        </div>

        {/* My Invitations List Section */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-sky-400" /> Proyek Undangan Anda
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Daftar undangan pernikahan digital yang terhubung ke akun Anda</p>
            </div>
            <a
              href="#/"
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-sky-300 rounded-xl text-xs font-semibold transition"
            >
              Buka Studio
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-sky-500/40 bg-sky-950/20 flex flex-col justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                    Utama (Rasio 9:16)
                  </span>
                  <span className="text-[10px] text-emerald-400 font-medium">● Publik</span>
                </div>
                <h4 className="font-bold text-white text-sm pt-1">Undangan Pernikahan Islami Modern</h4>
                <p className="text-xs text-slate-400">Dilengkapi 11 Slide, Musik Latar Syahdu, & Bingkai Ornamen Emas</p>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-sky-900/50">
                <a
                  href="#/"
                  className="flex-1 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold text-center transition shadow"
                >
                  Edit Undangan
                </a>
                <a
                  href="#/?mode=view"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-1 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500">
        <p>SaaS Wedding Invitation Platform • Powered by React, Vite, TypeScript & Supabase Auth</p>
      </footer>
    </div>
  );
};
