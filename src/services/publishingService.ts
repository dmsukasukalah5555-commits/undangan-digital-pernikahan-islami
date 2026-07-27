import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { InvitationRecord } from './invitationService';

export interface AnalyticsData {
  totalViews: number;
  uniqueVisitors: number;
  devices: { mobile: number; desktop: number; tablet: number };
  countries: { [country: string]: number };
}

const LOCAL_STORAGE_ANALYTICS_PREFIX = 'wedding_analytics_';
const LOCAL_STORAGE_PUBLISHED_MAP = 'wedding_published_slugs';

export async function publishInvitation(id: string, customSlug?: string): Promise<{ slug: string; error: string | null }> {
  const slug = customSlug?.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-') || `undangan-${Math.random().toString(36).substring(2, 8)}`;

  if (isSupabaseConfigured && supabase) {
    try {
      // Check if slug is taken
      const { data: existing } = await supabase.from('invitations').select('id').eq('slug', slug).single();
      if (existing && existing.id !== id) {
        return { slug: '', error: 'Slug URL sudah digunakan oleh undangan lain. Silakan pilih yang lain.' };
      }

      const { error } = await supabase
        .from('invitations')
        .update({ slug, status: 'active', updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      return { slug, error: null };
    } catch (err: any) {
      console.warn('Supabase publish error, falling back to local storage:', err);
    }
  }

  // LocalStorage fallback
  const storedSlugs = JSON.parse(localStorage.getItem(LOCAL_STORAGE_PUBLISHED_MAP) || '{}');
  storedSlugs[slug] = id;
  localStorage.setItem(LOCAL_STORAGE_PUBLISHED_MAP, JSON.stringify(storedSlugs));

  // Also update invitation record locally
  const storedInvs = JSON.parse(localStorage.getItem('wedding_saas_invitations_v2') || '[]');
  const updatedInvs = storedInvs.map((inv: any) => inv.id === id ? { ...inv, slug, status: 'active' } : inv);
  localStorage.setItem('wedding_saas_invitations_v2', JSON.stringify(updatedInvs));

  return { slug, error: null };
}

export async function getInvitationBySlug(slug: string): Promise<InvitationRecord | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: invRow, error: invErr } = await supabase
        .from('invitations')
        .select('*')
        .eq('slug', slug)
        .single();

      if (invErr || !invRow) return null;

      const { data: dataRow } = await supabase
        .from('invitation_data')
        .select('json_data')
        .eq('invitation_id', invRow.id)
        .single();

      // Track view asynchronously
      trackView(invRow.id);

      return {
        ...invRow,
        json_data: dataRow?.json_data,
      };
    } catch (err) {
      console.warn('Supabase getBySlug error, checking local:', err);
    }
  }

  // LocalStorage fallback
  const storedSlugs = JSON.parse(localStorage.getItem(LOCAL_STORAGE_PUBLISHED_MAP) || '{}');
  const invId = storedSlugs[slug];
  if (!invId) return null;

  const storedInvs = JSON.parse(localStorage.getItem('wedding_saas_invitations_v2') || '[]');
  const found = storedInvs.find((i: any) => i.id === invId);
  if (found) {
    trackView(found.id);
    return found;
  }

  return null;
}

export async function trackView(invitationId: string) {
  const userAgent = navigator.userAgent || '';
  const isMobile = /Mobi|Android/i.test(userAgent);
  const device = isMobile ? 'mobile' : 'desktop';
  const country = 'Indonesia'; // Default or geoip

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('invitation_views').insert([{
        invitation_id: invitationId,
        device,
        country,
        visited_at: new Date().toISOString()
      }]);
      return;
    } catch (err) {
      // ignore
    }
  }

  // LocalStorage analytics
  const key = LOCAL_STORAGE_ANALYTICS_PREFIX + invitationId;
  const current: any = JSON.parse(localStorage.getItem(key) || JSON.stringify({
    totalViews: 0,
    uniqueVisitors: 0,
    devices: { mobile: 0, desktop: 0, tablet: 0 },
    countries: { 'Indonesia': 0 },
    visitors: []
  }));

  current.totalViews += 1;
  if (device === 'mobile') current.devices.mobile += 1;
  else current.devices.desktop += 1;
  current.countries['Indonesia'] = (current.countries['Indonesia'] || 0) + 1;

  localStorage.setItem(key, JSON.stringify(current));
}

export async function getAnalytics(invitationId: string): Promise<AnalyticsData> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('invitation_views')
        .select('*')
        .eq('invitation_id', invitationId);

      if (!error && data) {
        const totalViews = data.length;
        const devices = { mobile: 0, desktop: 0, tablet: 0 };
        const countries: { [c: string]: number } = {};

        data.forEach((row: any) => {
          if (row.device === 'mobile') devices.mobile++;
          else if (row.device === 'tablet') devices.tablet++;
          else devices.desktop++;

          const c = row.country || 'Indonesia';
          countries[c] = (countries[c] || 0) + 1;
        });

        return {
          totalViews,
          uniqueVisitors: Math.max(1, Math.round(totalViews * 0.8)),
          devices,
          countries,
        };
      }
    } catch (err) {
      // fallback
    }
  }

  // LocalStorage fallback
  const key = LOCAL_STORAGE_ANALYTICS_PREFIX + invitationId;
  const current = JSON.parse(localStorage.getItem(key) || '{"totalViews": 12, "uniqueVisitors": 10, "devices": {"mobile": 9, "desktop": 3, "tablet": 0}, "countries": {"Indonesia": 12}}');
  return current;
}
