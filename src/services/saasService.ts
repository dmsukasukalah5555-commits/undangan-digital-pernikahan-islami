import { supabase, isSupabaseConfigured } from '../lib/supabase';

export type PlanType = 'free' | 'basic' | 'pro' | 'agency';

export interface SubscriptionInfo {
  plan: PlanType;
  status: 'active' | 'expired' | 'trialing' | 'cancelled';
  expiresAt: string;
  maxInvitations: number;
  customDomainEnabled: boolean;
  whiteLabelEnabled: boolean;
  teamMembersLimit: number;
}

export interface TeamMember {
  id: string;
  email: string;
  role: 'owner' | 'editor' | 'viewer';
  joinedAt: string;
}

export interface TemplateItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  designer: string;
  downloads: number;
  isPremium: boolean;
}

const LOCAL_STORAGE_PLAN_KEY = 'saas_subscription_plan';
const LOCAL_STORAGE_TEAM_KEY = 'saas_team_members';
const LOCAL_STORAGE_WHITELABEL_KEY = 'saas_whitelabel_config';

export function getUserSubscription(userId = 'default'): SubscriptionInfo {
  if (typeof window === 'undefined') {
    return getPlanDefaults('free');
  }
  const stored = localStorage.getItem(LOCAL_STORAGE_PLAN_KEY + '_' + userId);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fallback
    }
  }
  const def = getPlanDefaults('pro'); // Default to Pro for full SaaS demonstration
  localStorage.setItem(LOCAL_STORAGE_PLAN_KEY + '_' + userId, JSON.stringify(def));
  return def;
}

export function setUserSubscription(plan: PlanType, userId = 'default'): SubscriptionInfo {
  const info = getPlanDefaults(plan);
  localStorage.setItem(LOCAL_STORAGE_PLAN_KEY + '_' + userId, JSON.stringify(info));
  return info;
}

function getPlanDefaults(plan: PlanType): SubscriptionInfo {
  const now = new Date();
  const future = new Date();
  future.setFullYear(future.getFullYear() + 1);

  switch (plan) {
    case 'free':
      return { plan: 'free', status: 'active', expiresAt: future.toISOString(), maxInvitations: 1, customDomainEnabled: false, whiteLabelEnabled: false, teamMembersLimit: 1 };
    case 'basic':
      return { plan: 'basic', status: 'active', expiresAt: future.toISOString(), maxInvitations: 5, customDomainEnabled: false, whiteLabelEnabled: false, teamMembersLimit: 2 };
    case 'pro':
      return { plan: 'pro', status: 'active', expiresAt: future.toISOString(), maxInvitations: 25, customDomainEnabled: true, whiteLabelEnabled: false, teamMembersLimit: 5 };
    case 'agency':
      return { plan: 'agency', status: 'active', expiresAt: future.toISOString(), maxInvitations: 999, customDomainEnabled: true, whiteLabelEnabled: true, teamMembersLimit: 20 };
  }
}

export function getTeamMembers(): TeamMember[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(LOCAL_STORAGE_TEAM_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {}
  }
  const initial: TeamMember[] = [
    { id: 't-1', email: 'owner@weddingpro.id', role: 'owner', joinedAt: new Date().toISOString() },
    { id: 't-2', email: 'designer@weddingpro.id', role: 'editor', joinedAt: new Date().toISOString() },
  ];
  localStorage.setItem(LOCAL_STORAGE_TEAM_KEY, JSON.stringify(initial));
  return initial;
}

export function addTeamMember(email: string, role: 'editor' | 'viewer'): TeamMember[] {
  const list = getTeamMembers();
  const newMember: TeamMember = {
    id: 't-' + Math.random().toString(36).substring(2, 8),
    email,
    role,
    joinedAt: new Date().toISOString(),
  };
  const updated = [...list, newMember];
  localStorage.setItem(LOCAL_STORAGE_TEAM_KEY, JSON.stringify(updated));
  return updated;
}

export function removeTeamMember(id: string): TeamMember[] {
  const list = getTeamMembers();
  const updated = list.filter(m => m.id !== id);
  localStorage.setItem(LOCAL_STORAGE_TEAM_KEY, JSON.stringify(updated));
  return updated;
}

export interface WhiteLabelConfig {
  brandName: string;
  logoUrl: string;
  primaryColor: string;
  customFooterText: string;
}

export function getWhiteLabelConfig(): WhiteLabelConfig {
  if (typeof window === 'undefined') {
    return { brandName: 'WeddingPro SaaS', logoUrl: '', primaryColor: '#0284c7', customFooterText: 'Powered by WeddingPro WhiteLabel' };
  }
  const stored = localStorage.getItem(LOCAL_STORAGE_WHITELABEL_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch {}
  }
  const def = { brandName: 'WeddingPro SaaS', logoUrl: '', primaryColor: '#0284c7', customFooterText: 'Powered by WeddingPro WhiteLabel' };
  localStorage.setItem(LOCAL_STORAGE_WHITELABEL_KEY, JSON.stringify(def));
  return def;
}

export function saveWhiteLabelConfig(config: WhiteLabelConfig) {
  localStorage.setItem(LOCAL_STORAGE_WHITELABEL_KEY, JSON.stringify(config));
}

export const MARKETPLACE_TEMPLATES: TemplateItem[] = [
  { id: 'tpl-1', title: 'Islamic Royal Gold', category: 'Luxury', thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600', designer: 'Studio Al-Barakah', downloads: 1420, isPremium: false },
  { id: 'tpl-2', title: 'Minimalist Emerald', category: 'Modern', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600', designer: 'Nusantara Design', downloads: 980, isPremium: false },
  { id: 'tpl-3', title: 'Vintage Velvet', category: 'Classic', thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=600', designer: 'Bandung Wedding Arts', downloads: 2150, isPremium: true },
  { id: 'tpl-4', title: 'Neo Ottoman Luxe', category: 'Luxury', thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600', designer: 'Istanbul Studio', downloads: 740, isPremium: true },
];
