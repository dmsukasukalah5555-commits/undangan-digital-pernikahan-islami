import React, { useState } from 'react';
import { getTeamMembers, addTeamMember, removeTeamMember, TeamMember, getWhiteLabelConfig, saveWhiteLabelConfig, WhiteLabelConfig } from '../services/saasService';
import { ShieldAlert, Users, BarChart3, Settings, Save, Trash2, UserPlus, Check, Globe, DollarSign, Activity } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'analytics' | 'whitelabel' | 'team'>('users');
  const [team, setTeam] = useState<TeamMember[]>(() => getTeamMembers());
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<'editor' | 'viewer'>('editor');
  
  const [wlConfig, setWlConfig] = useState<WhiteLabelConfig>(() => getWhiteLabelConfig());
  const [wlSaved, setWlSaved] = useState(false);

  const mockUsers = [
    { id: 'u-1', name: 'Ahmad Fauzi', email: 'ahmad@example.com', plan: 'pro', status: 'Active', joined: '2026-01-15' },
    { id: 'u-2', name: 'Siti Rahma', email: 'siti@wedding.id', plan: 'agency', status: 'Active', joined: '2026-02-01' },
    { id: 'u-3', name: 'Budi Santoso', email: 'budi@gmail.com', plan: 'basic', status: 'Expired', joined: '2026-03-10' },
    { id: 'u-4', name: 'Dewi Lestari', email: 'dewi@studio.com', plan: 'free', status: 'Active', joined: '2026-05-20' },
  ];

  const handleAddTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim()) return;
    const updated = addTeamMember(newEmail, newRole);
    setTeam(updated);
    setNewEmail('');
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleRemoveTeam = (id: string) => {
    const updated = removeTeamMember(id);
    setTeam(updated);
  };

  const handleSaveWhiteLabel = (e: React.FormEvent) => {
    e.preventDefault();
    saveWhiteLabelConfig(wlConfig);
    setWlSaved(true);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    setTimeout(() => setWlSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center text-white shadow-lg">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white font-serif tracking-wide">
                Admin Panel &amp; Manajemen SaaS
              </h1>
              <p className="text-xs text-slate-400">Kontrol penuh pengguna, analitik platform, dan konfigurasi White-Label</p>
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
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'users' ? 'bg-sky-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Users className="w-4 h-4" /> Manajemen Pengguna
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'analytics' ? 'bg-sky-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <BarChart3 className="w-4 h-4" /> Analitik Platform
          </button>
          <button
            onClick={() => setActiveTab('whitelabel')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'whitelabel' ? 'bg-sky-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" /> Pengaturan White-Label
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition ${
              activeTab === 'team' ? 'bg-sky-600 text-white shadow' : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <UserPlus className="w-4 h-4" /> Tim Workspace
          </button>
        </div>

        {/* 1. USERS TAB */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-sky-400" /> Daftar Pengguna Terdaftar ({mockUsers.length})
                </h3>
                <span className="text-xs text-slate-400">Database Supabase / Local Tenant</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-3 px-4 font-semibold">Nama &amp; Email</th>
                      <th className="py-3 px-4 font-semibold">Paket</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Bergabung</th>
                      <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {mockUsers.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-white">{u.name}</div>
                          <div className="text-[11px] text-slate-400">{u.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 font-semibold text-[10px] uppercase border border-sky-500/30">
                            {u.plan}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                            u.status === 'Active' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-300 font-mono text-[11px]">{u.joined}</td>
                        <td className="py-3.5 px-4 text-right">
                          <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium transition">
                            Edit / Blokir
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
                <div className="text-xs text-slate-400 font-medium flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Total Pendapatan Bulanan</div>
                <div className="text-2xl font-bold text-white">Rp 14.850.000</div>
                <div className="text-[11px] text-emerald-400 font-medium">+18% dari bulan lalu</div>
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
                <div className="text-xs text-slate-400 font-medium flex items-center gap-1"><Users className="w-3.5 h-3.5 text-sky-400" /> Total Pengguna Aktif</div>
                <div className="text-2xl font-bold text-white">1,240</div>
                <div className="text-[11px] text-sky-400 font-medium">+95 pengguna baru minggu ini</div>
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
                <div className="text-xs text-slate-400 font-medium flex items-center gap-1"><Activity className="w-3.5 h-3.5 text-amber-400" /> Total Views Undangan</div>
                <div className="text-2xl font-bold text-white">84,392</div>
                <div className="text-[11px] text-amber-400 font-medium">99.99% uptime server</div>
              </div>
              <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-2">
                <div className="text-xs text-slate-400 font-medium flex items-center gap-1"><BarChart3 className="w-3.5 h-3.5 text-purple-400" /> Undangan Dipublikasikan</div>
                <div className="text-2xl font-bold text-white">520</div>
                <div className="text-[11px] text-purple-400 font-medium">Rata-rata 42 per hari</div>
              </div>
            </div>
          </div>
        )}

        {/* 3. WHITE-LABEL TAB */}
        {activeTab === 'whitelabel' && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 max-w-2xl">
            <div className="border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky-400" /> Konfigurasi Branding White-Label
              </h3>
              <p className="text-xs text-slate-400 pt-1">Ubah nama brand, logo, dan footer sesuai identitas agency Anda.</p>
            </div>

            {wlSaved && (
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4" /> Pengaturan White-Label berhasil disimpan!
              </div>
            )}

            <form onSubmit={handleSaveWhiteLabel} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">Nama Brand / Agency</label>
                <input
                  type="text"
                  value={wlConfig.brandName}
                  onChange={(e) => setWlConfig({ ...wlConfig, brandName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">URL Logo Brand</label>
                <input
                  type="text"
                  value={wlConfig.logoUrl}
                  onChange={(e) => setWlConfig({ ...wlConfig, logoUrl: e.target.value })}
                  placeholder="https://example.com/logo.png"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-300">Teks Kustom Footer</label>
                <input
                  type="text"
                  value={wlConfig.customFooterText}
                  onChange={(e) => setWlConfig({ ...wlConfig, customFooterText: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                />
              </div>

              <button
                type="submit"
                className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-semibold rounded-xl text-xs shadow flex items-center gap-2 transition"
              >
                <Save className="w-4 h-4" /> Simpan Konfigurasi White-Label
              </button>
            </form>
          </div>
        )}

        {/* 4. TEAM WORKSPACE TAB */}
        {activeTab === 'team' && (
          <div className="space-y-6 max-w-3xl">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-sky-400" /> Kolaborasi Tim Workspace
                </h3>
                <p className="text-xs text-slate-400 pt-1">Undang desainer atau editor untuk bersama-sama mengelola undangan digital.</p>
              </div>

              <form onSubmit={handleAddTeam} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="email.anggota@tim.com"
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                />
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as any)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 focus:outline-none"
                >
                  <option value="editor">Editor</option>
                  <option value="viewer">Viewer</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow"
                >
                  <UserPlus className="w-4 h-4" /> Undang Anggota
                </button>
              </form>

              <div className="space-y-2 pt-4">
                {team.map((m) => (
                  <div key={m.id} className="flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl">
                    <div className="space-y-0.5">
                      <div className="font-semibold text-white text-xs">{m.email}</div>
                      <div className="text-[10px] text-slate-400 uppercase">Peran: {m.role}</div>
                    </div>
                    {m.role !== 'owner' && (
                      <button
                        onClick={() => handleRemoveTeam(m.id)}
                        className="p-2 rounded-xl bg-rose-950/40 text-rose-400 hover:bg-rose-900/50 border border-rose-800/60 transition"
                        title="Hapus Anggota"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
export default AdminPanel;
