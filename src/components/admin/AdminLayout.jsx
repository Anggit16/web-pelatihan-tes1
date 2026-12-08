import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Camera,
  ExternalLink,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  UserCheck,
  X,
} from 'lucide-react';
import BrandLogo from '../BrandLogo';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function AdminLayout({ title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { adminUser, logout } = useAdminAuth();
  const { registrations } = useAppData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const pendingCount = registrations.filter((r) => r.status === 'Menunggu').length;

  const navItems = [
    {
      label: 'Ringkasan Dashboard',
      to: '/admin',
      end: true,
      icon: LayoutDashboard,
    },
    {
      label: 'Pendaftaran Masuk',
      to: '/admin/pendaftaran',
      icon: Inbox,
      badge: pendingCount > 0 ? pendingCount : null,
    },
    {
      label: 'Data Pelatihan',
      to: '/admin/pelatihan',
      icon: GraduationCap,
    },
    {
      label: 'Artikel & Regulasi',
      to: '/admin/artikel',
      icon: BookOpen,
    },
    {
      label: 'Dokumentasi Aktivitas',
      to: '/admin/aktivitas',
      icon: Camera,
    },
  ];

  const handleLogout = () => {
    logout();
    showToast({
      type: 'success',
      title: 'Berhasil Keluar',
      message: 'Sesi administrator telah diakhiri dengan aman.',
    });
    navigate('/admin/login');
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-[#06142E] px-4 py-6 text-white">
      <div>
        <div className="flex items-center justify-between px-2">
          <Link to="/admin" onClick={() => setSidebarOpen(false)}>
            <BrandLogo variant="light" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu samping"
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="mt-5 px-2">
          <span className="inline-flex rounded-full border border-white/15 bg-[#081733] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#93C5FD]">
            Admin Portal PJK3
          </span>
        </div>

        <nav aria-label="Menu administrator" className="mt-6 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#15549A] font-semibold text-white'
                      : 'text-slate-300 hover:bg-[#081733] hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span>{item.label}</span>
                </span>

                {item.badge !== undefined && item.badge !== null && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1D63B8] px-1.5 text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/15 pt-4">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-[#081733] hover:text-white"
        >
          <ExternalLink className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>Lihat Website Publik</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-[#DC2626]/20 hover:text-white"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>Keluar Sesi</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F7FB] text-[#1E293B]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-[#06142E]/70"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-72 max-w-[85vw]"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Buka menu navigasi admin"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#1E293B] hover:bg-[#F4F7FB] lg:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
              <div>
                <h1 className="text-lg font-bold text-[#1E293B] sm:text-xl">{title}</h1>
                {subtitle && (
                  <p className="hidden text-xs text-[#64748B] sm:block">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/admin/pelatihan?action=create"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#15549A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:text-sm"
              >
                <Plus className="h-4 w-4" strokeWidth={2} />
                <span className="hidden sm:inline">Tambah Pelatihan</span>
                <span className="sm:hidden">Tambah</span>
              </Link>

              <div className="hidden items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#F4F7FB] py-1.5 pl-2 pr-3.5 md:flex">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#15549A] text-white">
                  <UserCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1E293B]">{adminUser?.name}</p>
                  <p className="text-[11px] text-[#64748B]">{adminUser?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
