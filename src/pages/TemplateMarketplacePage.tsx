import React, { useState } from 'react';
import { MARKETPLACE_TEMPLATES, TemplateItem } from '../services/saasService';
import { useAuth } from '../auth/AuthContext';
import { LayoutGrid, Sparkles, Download, CheckCircle2, Search, Heart, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TemplateMarketplacePage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [installedId, setInstalledId] = useState<string | null>(null);

  const categories = ['All', 'Luxury', 'Modern', 'Classic'];

  const filtered = MARKETPLACE_TEMPLATES.filter(t => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesQuery = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.designer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const handleUseTemplate = (tpl: TemplateItem) => {
    setInstalledId(tpl.id);
    confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 } });
    setTimeout(() => {
      window.location.hash = '#/';
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white font-serif tracking-wide">
                Marketplace Template Undangan
              </h1>
              <p className="text-xs text-slate-400">Pilih desain template siap pakai karya desainer profesional</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#/dashboard"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs transition"
            >
              Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-6">
        {installedId && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2 shadow-xl animate-fade-in">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Template berhasil dipasang! Mengalihkan ke Studio Editor...</span>
          </div>
        )}

        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-sky-950/60 border border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-semibold text-[11px] border border-sky-500/30">
              Koleksi Eksklusif Desainer
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Pilih &amp; Pasang Template Undangan Sesuai Selera
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Semua template dioptimalkan untuk rasio 9:16 mobile, dilengkapi animasi halus, dan kompatibel penuh dengan editor kami.
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari template atau desainer..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-sky-500 shadow"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between group transition-all"
            >
              <div className="relative aspect-[9/12] overflow-hidden bg-slate-950">
                <img
                  src={tpl.thumbnail}
                  alt={tpl.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md text-sky-300 text-[10px] font-bold border border-slate-800">
                    {tpl.category}
                  </span>
                  {tpl.isPremium && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/90 text-slate-950 text-[10px] font-bold shadow">
                      Pro
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-white text-sm group-hover:text-sky-300 transition">{tpl.title}</h3>
                  <p className="text-[11px] text-slate-400">Oleh <span className="text-slate-200 font-medium">{tpl.designer}</span></p>
                  <p className="text-[10px] text-slate-500 pt-0.5">📥 {tpl.downloads} kali dipasang</p>
                </div>

                <button
                  onClick={() => handleUseTemplate(tpl)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Gunakan Template</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
export default TemplateMarketplacePage;
