import React from 'react';
import { useAuth } from './AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  redirectTo?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  redirectTo = '/login',
}) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-sky-500 border-t-transparent animate-spin" />
          <p className="text-xs">Memuat sesi pengguna...</p>
        </div>
      </div>
    );
  }

  if (requireAuth && !user) {
    // Redirect to login
    window.location.hash = '#/login';
    return null;
  }

  if (!requireAuth && user) {
    // Authenticated users trying to access login/register get redirected to dashboard
    window.location.hash = '#/dashboard';
    return null;
  }

  return <>{children}</>;
};
