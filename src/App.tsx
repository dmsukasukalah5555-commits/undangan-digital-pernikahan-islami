import React, { useState, useEffect } from 'react';
import { PhoneContainer } from './components/PhoneContainer';
import { EditorPanel } from './components/EditorPanel';
import { useWeddingData } from './hooks/useWeddingData';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { DashboardPage } from './pages/DashboardPage';
import { MyInvitationsPage } from './pages/MyInvitationsPage';
import { PublicInvitationPage } from './pages/PublicInvitationPage';
import { BillingPage } from './pages/BillingPage';
import { TemplateMarketplacePage } from './pages/TemplateMarketplacePage';
import { AdminPanel } from './pages/AdminPanel';
import {
  Maximize2,
  Heart,
  Smartphone,
  X,
  User as UserIcon,
  LogIn,
  LayoutDashboard,
  LogOut,
  FolderOpen
} from 'lucide-react';

function AppContent() {
  const {
    invitationData,
    setInvitationData,
    isViewOnly,
    setIsViewOnly,
    resetToDefault
  } = useWeddingData();

  const { user, signOut } = useAuth();
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isFullscreenStory, setIsFullscreenStory] = useState<boolean>(false);
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Router based on hash
  if (currentHash === '#/login') {
    return (
      <ProtectedRoute requireAuth={false}>
        <LoginPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/register') {
    return (
      <ProtectedRoute requireAuth={false}>
        <RegisterPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/forgot-password') {
    return (
      <ProtectedRoute requireAuth={false}>
        <ForgotPasswordPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/dashboard') {
    return (
      <ProtectedRoute requireAuth={true}>
        <DashboardPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/my-invitations') {
    return (
      <ProtectedRoute requireAuth={true}>
        <MyInvitationsPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/billing') {
    return (
      <ProtectedRoute requireAuth={true}>
        <BillingPage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/marketplace') {
    return (
      <ProtectedRoute requireAuth={true}>
        <TemplateMarketplacePage />
      </ProtectedRoute>
    );
  }

  if (currentHash === '#/admin') {
    return (
      <ProtectedRoute requireAuth={true}>
        <AdminPanel />
      </ProtectedRoute>
    );
  }

  if (currentHash.startsWith('#/i/')) {
    const slug = currentHash.replace('#/i/', '').split('?')[0];
    return <PublicInvitationPage slug={slug} />;
  }

  // If in View-Only / Shared Invitation mode (e.g. ?mode=view)
  if (isViewOnly) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-0 md:p-4 relative font-sans-body selection:bg-blue-600 selection:text-white">
        <PhoneContainer
          data={invitationData}
          activeSlideIndex={activeSlideIndex}
          onSlideChange={setActiveSlideIndex}
          isFullscreen={true}
          onToggleFullscreen={() => {}}
          onDataChange={setInvitationData}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Studio Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Title & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Heart className="w-5 h-5 fill-white/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white font-serif-heading tracking-wide">
                  Undangan Digital Pernikahan Islami
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-blue-950 text-sky-300 text-[10px] font-bold border border-blue-800/80">
                  Rasio 9:16
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Modern Islamic Luxury • Dilengkapi Pilihan Bingkai &amp; Musik Latar Syahdu
              </p>
            </div>
          </div>

          {/* Action Shortcuts Header & Auth Navbar Status */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
            <button
              onClick={() => setIsViewOnly(true)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition-all active:scale-95"
              title="Lihat Tampilan Seperti Tamu (Tanpa Panel Editor)"
            >
              <Smartphone className="w-3.5 h-3.5 text-sky-400" />
              <span>Tampilan Tamu</span>
            </button>

            <button
              onClick={() => setIsFullscreenStory(true)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition-all active:scale-95"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Layar Penuh</span>
            </button>

            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <a
                  href="#/my-invitations"
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition"
                  title="Daftar Undangan Saya"
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Undanganku</span>
                </a>
                <a
                  href="#/dashboard"
                  className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1.5 shadow transition"
                  title="Dashboard SaaS Anda"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </a>
                <button
                  onClick={async () => {
                    await signOut();
                    window.location.hash = '#/';
                  }}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 text-xs border border-slate-700 transition"
                  title="Keluar"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <a
                  href="#/login"
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Masuk</span>
                </a>
                <a
                  href="#/register"
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold text-xs flex items-center gap-1.5 shadow transition"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span>Daftar</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Studio Body Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: 9:16 Smartphone Live Preview Frame */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-3">
          <div className="flex items-center gap-2 text-xs text-sky-400 font-semibold uppercase tracking-wider">
            <Smartphone className="w-4 h-4 text-blue-500" />
            <span>Tampilan Smartphone (1080 × 1920)</span>
          </div>

          <PhoneContainer
            data={invitationData}
            activeSlideIndex={activeSlideIndex}
            onSlideChange={setActiveSlideIndex}
            onToggleFullscreen={() => setIsFullscreenStory(true)}
            onDataChange={setInvitationData}
          />
        </div>

        {/* Right Column: Live Editor & Customizer Studio */}
        <div className="lg:col-span-7 h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
          <EditorPanel
            data={invitationData}
            onChange={setInvitationData}
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={setActiveSlideIndex}
            onResetDefault={resetToDefault}
          />
        </div>
      </main>

      {/* Fullscreen Presentation Modal */}
      {isFullscreenStory && (
        <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-0 md:p-4">
          <button
            onClick={() => setIsFullscreenStory(false)}
            className="absolute top-4 right-4 z-50 p-3 rounded-full bg-slate-900/80 text-white hover:bg-slate-800 border border-slate-700 backdrop-blur-md shadow-xl transition-all"
            title="Keluarkan Dari Layar Penuh"
          >
            <X className="w-5 h-5" />
          </button>

          <PhoneContainer
            data={invitationData}
            activeSlideIndex={activeSlideIndex}
            onSlideChange={setActiveSlideIndex}
            isFullscreen={true}
            onToggleFullscreen={() => setIsFullscreenStory(false)}
            onDataChange={setInvitationData}
          />
        </div>
      )}

      {/* Studio Footer */}
      <footer className="border-t border-slate-900 py-4 px-6 text-center text-xs text-slate-500">
        <p>
          Studio Undangan Digital Pernikahan Islami Indonesia 9:16 • 11 Slide Lengkap dengan Dekorasi Bingkai &amp; Customizer SaaS Platform
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
