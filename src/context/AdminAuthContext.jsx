import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest, resetCsrfToken } from '../lib/api';

const STORAGE_KEY = 'fc_admin_session_v1';

const AdminAuthContext = createContext(null);

const DEFAULT_ADMIN_USER = {
  name: 'Administrator Utama',
  role: 'Admin PJK3 — PT Fresh Galang Mandiri',
  email: 'bocahterhormat628@gmail.com',
};

function readInitialSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function persistSession(user, remember) {
  try {
    const serialized = JSON.stringify(user);
    if (remember) {
      localStorage.setItem(STORAGE_KEY, serialized);
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, serialized);
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Sesi server tetap berlaku walau penyimpanan browser diblokir.
  }
}

function clearStoredSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sesi server tetap ditutup saat endpoint tersedia.
  }
}

function validateOfflineCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedPassword = String(password || '');
  const isDemoMatch =
    normalizedEmail === 'bocahterhormat628@gmail.com' && normalizedPassword === 'FreshK3#2026';
  const isValidFallback =
    normalizedEmail.endsWith('@freshconsultant.co.id') && normalizedPassword.length >= 6;

  if (!isDemoMatch && !isValidFallback) {
    return { ok: false, message: 'Email atau kata sandi tidak sesuai.' };
  }

  return {
    ok: true,
    user: {
      ...DEFAULT_ADMIN_USER,
      email: normalizedEmail,
      loggedInAt: new Date().toISOString(),
    },
  };
}

export function AdminAuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(readInitialSession);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let active = true;

    apiRequest('/admin/me')
      .then(({ user }) => {
        if (!active || !user) return;
        setAdminUser(user);
        persistSession(user, Boolean(localStorage.getItem(STORAGE_KEY)));
      })
      .catch((error) => {
        if (active && error.status === 401) {
          clearStoredSession();
          setAdminUser(null);
        }
      })
      .finally(() => {
        if (active) setIsChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async ({ email, password, remember = true }) => {
    try {
      const response = await apiRequest('/admin/login', {
        method: 'POST',
        body: { email, password },
      });
      resetCsrfToken();
      const user = response.user;
      persistSession(user, remember);
      setAdminUser(user);
      return { ok: true, user, source: 'backend' };
    } catch (error) {
      if (error.status) {
        return { ok: false, message: error.message };
      }

      const result = validateOfflineCredentials(email, password);
      if (result.ok) {
        persistSession(result.user, remember);
        setAdminUser(result.user);
        return { ...result, source: 'offline' };
      }

      return result;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiRequest('/admin/logout', { method: 'POST' });
    } catch {
      // Tetap hapus sesi lokal ketika backend sedang tidak tersedia.
    } finally {
      resetCsrfToken();
    }
    clearStoredSession();
    setAdminUser(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAuthenticated: Boolean(adminUser),
        isChecking,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return ctx;
}
