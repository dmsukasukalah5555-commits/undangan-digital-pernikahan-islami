import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext';
import { getUserSubscription, setUserSubscription, SubscriptionInfo, PlanType } from '../services/saasService';
import { CreditCard, CheckCircle2, Shield, Sparkles, Zap, Award, Crown, ArrowRight, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const BillingPage: React.FC = () => {
  const { user } = useAuth();
  const [sub, setSub] = useState<SubscriptionInfo>(() => getUserSubscription(user?.id));
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleUpgrade = (plan: PlanType) => {
    const updated = setUserSubscription(plan, user?.id);
    setSub(updated);
    setSuccessMsg(`Berhasil beralih ke paket ${plan.toUpperCase()}! Langganan aktif.`);
    confetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const plans: { id: PlanType; name: string; price: string; desc: string; features: string[]; icon: any; popular?: boolean }[] = [
    {
      id: 'free',
      name: 'Free Starter',
      price: 'Rp 0 / bln',
      desc: 'Cocok untuk coba-coba membuat 1 undangan digital.',
      features: ['1 Undangan Aktif', '11 Slide Standar', 'Musik Latar & Bingkai', 'Subdomain Publik'],
      icon: Shield
    },
    {
      id: 'basic',
      name: 'Basic Creator',
      price: 'Rp 99.000 / bln',
      desc: 'Untuk pasangan yang ingin fitur lebih lengkap.',
      features: ['5 Undangan Aktif', 'Analitik Pengunjung', 'QR Code Tamu', 'Dukungan Prioritas'],
      icon: Zap
    },
    {
      id: 'pro',
      name: 'Pro Professional',
      price: 'Rp 199.000 / bln',
      desc: 'Fitur tanpa batas untuk profesional & wedding organizer.',
      features: ['25 Undangan Aktif', 'Custom Domain', 'Export Data RSVP', 'Analitik Lengkap'],
      icon: Award,
      popular: true
    },
    {
      id: 'agency',
      name: 'Agency Enterprise',
      price: 'Rp 499.000 / bln',
      desc: 'Solusi white-label penuh untuk agensi & tim besar.',
      features: ['Undangan Tanpa Batas', 'White-Label Branding', 'Tim Workspace (20 Orang)', 'API & Custom CSS'],
      icon: Crown
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans-body selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-lg">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-white font-serif tracking-wide">
                Billing &amp; Paket Langganan SaaS
              </h1>
              <p className="text-xs text-slate-400">Kelola paket aktif, perpanjangan, dan batas fitur platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#/dashboard"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-semibold text-xs transition"
            >
              Kembali ke Dashboard
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 space-y-8">
        {successMsg && (
          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2 shadow-xl animate-bounce">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Current Active Plan Status Box */}
        <div className="bg-gradient-to-r from-blue-950/80 via-slate-900 to-sky-950/80 border border-blue-900/50 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 font-semibold text-[11px] border border-sky-500/30 uppercase">
                Paket Aktif: {sub.plan}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold text-[11px] border border-emerald-500/30">
                Status: {sub.status}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-white">
              Langganan SaaS Anda Berjalan Normal
            </h2>
            <p className="text-xs text-slate-300">
              Masa berlaku langganan hingga: <span className="text-sky-300 font-mono">{new Date(sub.expiresAt).toLocaleDateString()}</span>
            </p>
          </div>

          <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-center shrink-0 space-y-1 min-w-[200px]">
            <div className="text-[11px] text-slate-400 font-medium">Batas Undangan Aktif</div>
            <div className="text-2xl font-bold text-sky-400">{sub.maxInvitations === 999 ? 'Unlimited' : sub.maxInvitations}</div>
            <div className="text-[10px] text-emerald-400">Custom Domain: {sub.customDomainEnabled ? 'Aktif' : 'Tidak'}</div>
          </div>
        </div>

        {/* Subscription Plans Grid */}
        <div className="space-y-4">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold font-serif text-white">Pilih Paket SaaS Sesuai Kebutuhan Anda</h3>
            <p className="text-xs text-slate-400">Upgrade atau downgrade kapan saja dengan sistem tagihan otomatis.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {plans.map((p) => {
              const Icon = p.icon;
              const isCurrent = sub.plan === p.id;

              return (
                <div
                  key={p.id}
                  className={`bg-slate-900/90 border rounded-3xl p-6 flex flex-col justify-between gap-6 relative shadow-2xl transition-all ${
                    p.popular ? 'border-sky-500 ring-2 ring-sky-500/30 scale-[1.02]' : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold text-[10px] uppercase tracking-wider shadow">
                      Paling Populer
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-600/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-sm">{p.name}</h4>
                      <div className="text-lg font-extrabold text-sky-300">{p.price}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed pt-1">{p.desc}</p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      {p.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => handleUpgrade(p.id)}
                    disabled={isCurrent}
                    className={`w-full py-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition shadow ${
                      isCurrent
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 cursor-default'
                        : 'bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white shadow-sky-500/25'
                    }`}
                  >
                    {isCurrent ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Paket Saat Ini</span>
                      </>
                    ) : (
                      <>
                        <span>Pilih Paket {p.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
export default BillingPage;
