import React, { createContext, useCallback, useContext, useState } from 'react';

const STORAGE_KEY = 'fc_admin_session_v1';

const AdminAuthContext = createContext(null);

const DEFAULT_ADMIN_USER = {
  name: 'Administrator Utama',
  role: 'Admin PJK3 — PT Fresh Galang Mandiri',
  email: 'admin@freshconsultant.co.id',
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

export function AdminAuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(readInitialSession);

  const login = useCallback(({ email, password, remember = true }) => {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const normalizedPassword = String(password || '');

    // Kredensial demo standar atau format email korporat valid dengan sandi >= 6 karakter
    const isDemoMatch =
      normalizedEmail === 'admin@freshconsultant.co.id' &&
      normalizedPassword === 'FreshK3#2026';
    const isValidFallback =
      normalizedEmail.endsWith('@freshconsultant.co.id') &&
      normalizedPassword.length >= 6;

    if (!isDemoMatch && !isValidFallback) {
      return {
        ok: false,
        message:
          'Email atau kata sandi tidak sesuai. Gunakan akun admin @freshconsultant.co.id.',
      };
    }

    const userObj = {
      ...DEFAULT_ADMIN_USER,
      email: normalizedEmail,
      loggedInAt: new Date().toISOString(),
    };

    try {
      const serialized = JSON.stringify(userObj);
      if (remember) {
        localStorage.setItem(STORAGE_KEY, serialized);
        sessionStorage.removeItem(STORAGE_KEY);
      } else {
        sessionStorage.setItem(STORAGE_KEY, serialized);
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Abaikan jika storage diblokir
    }

    setAdminUser(userObj);
    return { ok: true, user: userObj };
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
    setAdminUser(null);
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAuthenticated: Boolean(adminUser),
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
