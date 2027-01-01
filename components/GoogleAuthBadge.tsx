import React, { useState, useEffect, useRef } from 'react';
import { LogOut, ShieldCheck, User } from 'lucide-react';
import {
  AuthUser,
  getStoredAuthUser,
  saveAuthSession,
  clearAuthSession,
  normalizeGoogleUser,
} from '../utils/authSession';

declare global {
  interface Window {
    google?: any;
  }
}

export const GoogleAuthBadge: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredAuthUser());
  const [showInfo, setShowInfo] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID || '';
  const apiBase = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5001';

  useEffect(() => {
    if (!clientId || user) return;

    const initGsi = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response: { credential?: string }) => {
          if (!response.credential) return;
          setAuthError(null);
          try {
            const res = await fetch(`${apiBase}/api/auth/google`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ idToken: response.credential }),
            });
            if (!res.ok) {
              throw new Error('Google token verification failed');
            }
            const data = await res.json();
            const normalized = normalizeGoogleUser(data.user);
            if (normalized) {
              saveAuthSession(normalized, response.credential);
              setUser(normalized);
            }
          } catch (err: any) {
            setAuthError(err?.message || 'Sign-in failed');
          }
        },
      });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline',
        size: 'medium',
        shape: 'pill',
        text: 'signin_with',
      });
    };

    if (window.google?.accounts?.id) {
      initGsi();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-gis="true"]');
    if (existing) {
      existing.addEventListener('load', initGsi, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.dataset.gis = 'true';
    script.onload = initGsi;
    document.head.appendChild(script);
  }, [clientId, apiBase, user]);

  const handleSignOut = () => {
    clearAuthSession();
    setUser(null);
  };

  if (user) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm">
        {user.picture ? (
          <img src={user.picture} alt={user.name} className="w-6 h-6 rounded-full object-cover" />
        ) : (
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
            {user.name[0]?.toUpperCase()}
          </div>
        )}
        <span className="text-xs font-bold text-slate-800 max-w-[110px] truncate">{user.name}</span>
        <button
          type="button"
          onClick={handleSignOut}
          title="Sign out"
          aria-label="Sign out"
          className="text-slate-400 hover:text-red-600 transition-colors p-0.5"
        >
          <LogOut size={13} />
        </button>
      </div>
    );
  }

  if (clientId) {
    return (
      <div className="flex flex-col items-end">
        <div ref={buttonRef} />
        {authError && <span className="text-[10px] text-red-600 mt-1">{authError}</span>}
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowInfo((v) => !v)}
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-300 text-xs font-bold text-slate-700 shadow-sm min-h-[38px]"
      >
        <User size={14} className="text-blue-600" />
        <span>Google Sign-In</span>
      </button>

      {showInfo && (
        <div className="absolute right-0 mt-2 w-72 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl z-50 text-left">
          <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 mb-1.5">
            <ShieldCheck size={15} className="text-blue-600" /> Google OAuth Setup
          </div>
          <p className="text-xs text-slate-600 leading-relaxed mb-2">
            Add <code className="bg-slate-100 px-1 rounded">VITE_GOOGLE_CLIENT_ID</code> to <code className="bg-slate-100 px-1 rounded">.env</code> to enable live Google Sign-In and backend progress sync.
          </p>
          <button
            type="button"
            onClick={() => setShowInfo(false)}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            Got it
          </button>
        </div>
      )}
    </div>
  );
};
