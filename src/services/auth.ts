import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
}

const LOCAL_STORAGE_USER_KEY = 'wedding_saas_mock_user';

export async function signIn(email: string, password: string):Promise<{ user: AuthUser | null; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { user: null, error: error.message };
    if (data.user) {
      return {
        user: { id: data.user.id, email: data.user.email || email, name: data.user.user_metadata?.name || email.split('@')[0] },
        error: null,
      };
    }
    return { user: null, error: 'Login failed' };
  } else {
    // Fallback Mock Auth for preview without Supabase keys
    if (!email || !password) return { user: null, error: 'Email dan password wajib diisi' };
    const mockUser: AuthUser = { id: 'mock-user-1', email, name: email.split('@')[0] };
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(mockUser));
    return { user: mockUser, error: null };
  }
}

export async function signUp(email: string, password: string, name?: string): Promise<{ user: AuthUser | null; error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name: name || email.split('@')[0] }
      }
    });
    if (error) return { user: null, error: error.message };
    if (data.user) {
      return {
        user: { id: data.user.id, email: data.user.email || email, name: name || data.user.user_metadata?.name },
        error: null,
      };
    }
    return { user: null, error: 'Pendaftaran gagal' };
  } else {
    // Fallback Mock Register
    if (!email || !password) return { user: null, error: 'Email dan password wajib diisi' };
    const mockUser: AuthUser = { id: 'mock-user-1', email, name: name || email.split('@')[0] };
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(mockUser));
    return { user: mockUser, error: null };
  }
}

export async function signOut(): Promise<{ error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.signOut();
    return { error: error ? error.message : null };
  } else {
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
    return { error: null };
  }
}

export async function resetPassword(email: string): Promise<{ error: string | null }> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/login',
    });
    return { error: error ? error.message : null };
  } else {
    if (!email) return { error: 'Email wajib diisi' };
    return { error: null };
  }
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (isSupabaseConfigured && supabase) {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      return {
        id: session.user.id,
        email: session.user.email || '',
        name: session.user.user_metadata?.name || session.user.email?.split('@')[0],
      };
    }
    return null;
  } else {
    const stored = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
    return null;
  }
}
