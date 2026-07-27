import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';

export interface InvitationRecord {
  id: string;
  user_id: string;
  title: string;
  slug?: string;
  status: 'active' | 'archived' | 'trash';
  created_at: string;
  updated_at: string;
  json_data?: InvitationData;
}

const LOCAL_STORAGE_INVITATIONS_KEY = 'wedding_saas_invitations_v2';
const LOCAL_STORAGE_ACTIVE_ID_KEY = 'wedding_saas_active_invitation_id';

// Helper for mock storage
function getMockInvitations(): InvitationRecord[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(LOCAL_STORAGE_INVITATIONS_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fallback
    }
  }
  // Default initial mock invitation
  const defaultInv: InvitationRecord = {
    id: 'mock-inv-1',
    user_id: 'mock-user-1',
    title: 'Pernikahan Islami Utama',
    status: 'active',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    json_data: defaultInvitationData,
  };
  localStorage.setItem(LOCAL_STORAGE_INVITATIONS_KEY, JSON.stringify([defaultInv]));
  return [defaultInv];
}

function saveMockInvitations(invs: InvitationRecord[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LOCAL_STORAGE_INVITATIONS_KEY, JSON.stringify(invs));
}

export async function fetchUserInvitations(userId: string): Promise<InvitationRecord[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: invs, error: invError } = await supabase
        .from('invitations')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false });

      if (invError) throw invError;
      if (!invs) return [];

      // Fetch json_data for each
      const results: InvitationRecord[] = [];
      for (const inv of invs) {
        const { data: dataRow } = await supabase
          .from('invitation_data')
          .select('json_data')
          .eq('invitation_id', inv.id)
          .single();

        results.push({
          ...inv,
          json_data: dataRow?.json_data || defaultInvitationData,
        });
      }
      return results;
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local storage:', err);
    }
  }

  // Mock / LocalStorage implementation
  const list = getMockInvitations();
  return list.filter(i => i.user_id === userId || i.user_id === 'mock-user-1');
}

export async function createInvitation(userId: string, title = 'Undangan Baru Pernikahan', initialData?: InvitationData): Promise<InvitationRecord | null> {
  const newId = 'inv-' + Math.random().toString(36).substring(2, 9);
  const now = new Date().toISOString();
  const dataToUse = initialData || defaultInvitationData;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: invRow, error: invErr } = await supabase
        .from('invitations')
        .insert([{ user_id: userId, title, status: 'active' }])
        .select()
        .single();

      if (invErr) throw invErr;
      if (!invRow) return null;

      const { error: dataErr } = await supabase
        .from('invitation_data')
        .insert([{ invitation_id: invRow.id, json_data: dataToUse }]);

      if (dataErr) throw dataErr;

      return {
        ...invRow,
        json_data: dataToUse,
      };
    } catch (err) {
      console.warn('Supabase create failed, using local fallback:', err);
    }
  }

  // LocalStorage fallback
  const list = getMockInvitations();
  const newRecord: InvitationRecord = {
    id: newId,
    user_id: userId,
    title,
    status: 'active',
    created_at: now,
    updated_at: now,
    json_data: dataToUse,
  };
  list.unshift(newRecord);
  saveMockInvitations(list);
  return newRecord;
}

export async function updateInvitation(
  id: string,
  updates: { title?: string; status?: 'active' | 'archived' | 'trash'; json_data?: InvitationData }
): Promise<boolean> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    try {
      if (updates.title !== undefined || updates.status !== undefined) {
        const invPayload: any = { updated_at: now };
        if (updates.title !== undefined) invPayload.title = updates.title;
        if (updates.status !== undefined) invPayload.status = updates.status;

        const { error: invErr } = await supabase
          .from('invitations')
          .update(invPayload)
          .eq('id', id);
        if (invErr) throw invErr;
      }

      if (updates.json_data !== undefined) {
        const { error: dataErr } = await supabase
          .from('invitation_data')
          .upsert({ invitation_id: id, json_data: updates.json_data, updated_at: now }, { onConflict: 'invitation_id' });
        if (dataErr) throw dataErr;
      }

      return true;
    } catch (err) {
      console.warn('Supabase update failed, updating local fallback:', err);
    }
  }

  // LocalStorage fallback
  const list = getMockInvitations();
  const index = list.findIndex(i => i.id === id);
  if (index === -1) return false;

  if (updates.title !== undefined) list[index].title = updates.title;
  if (updates.status !== undefined) list[index].status = updates.status;
  if (updates.json_data !== undefined) list[index].json_data = updates.json_data;
  list[index].updated_at = now;

  saveMockInvitations(list);
  return true;
}

export async function deleteInvitation(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from('invitations').delete().eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.warn('Supabase delete failed, using local fallback:', err);
    }
  }

  const list = getMockInvitations();
  const filtered = list.filter(i => i.id !== id);
  saveMockInvitations(filtered);
  return true;
}

export async function duplicateInvitation(id: string, userId: string): Promise<InvitationRecord | null> {
  let source: InvitationRecord | undefined;

  if (isSupabaseConfigured && supabase) {
    try {
      const { data: invRow } = await supabase.from('invitations').select('*').eq('id', id).single();
      const { data: dataRow } = await supabase.from('invitation_data').select('json_data').eq('invitation_id', id).single();
      if (invRow) {
        source = {
          ...invRow,
          json_data: dataRow?.json_data || defaultInvitationData,
        };
      }
    } catch (err) {
      console.warn('Supabase duplicate fetch failed:', err);
    }
  }

  if (!source) {
    const list = getMockInvitations();
    source = list.find(i => i.id === id);
  }

  if (!source) return null;

  const newTitle = `${source.title} (Salinan)`;
  return await createInvitation(userId, newTitle, source.json_data);
}
