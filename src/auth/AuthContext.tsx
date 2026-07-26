import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthUser, getCurrentUser, signIn as apiSignIn, signUp as apiSignUp, signOut as apiSignOut, resetPassword as apiResetPassword } from './auth';
import { isSupabaseConfigured, supabase } from './supabase';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  isSupabaseActive: boolean;
  signIn: (e: string, p: string) => Promise<{ error: string | null }>;
  signUp: (e: string, p: string, n?: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  resetPassword: (e: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    async function initAuth() {
      try {
        const currentUser = await getCurrentUser();
        if (isMounted) {
          setUser(currentUser);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }

      if (isSupabaseConfigured && supabase) {
        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
          if (session?.user) {
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              name: session.user.user_metadata?.name || session.user.email?.split('@')[0],
            });
          } else {
            setUser(null);
          }
          setLoading(false);
        });

        return () => {
          subscription.unsubscribe();
        };
      }
    }

    initAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  const signIn = async (email: string, pass: string) => {
    const res = await apiSignIn(email, pass);
    if (res.user) setUser(res.user);
    return { error: res.error };
  };

  const signUp = async (email: string, pass: string, name?: string) => {
    const res = await apiSignUp(email, pass, name);
    if (res.user) setUser(res.user);
    return { error: res.error };
  };

  const signOut = async () => {
    await apiSignOut();
    setUser(null);
  };

  const resetPassword = async (email: string) => {
    return await apiResetPassword(email);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isSupabaseActive: isSupabaseConfigured, signIn, signUp, signOut, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
