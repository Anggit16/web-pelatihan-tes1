import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import SearchModal from './SearchModal';

const trainingDropdownItems = [
  {
    label: 'Pelatihan Sertifikasi',
    description: 'Pembinaan resmi berlisensi KEMNAKER RI & BNSP',
    to: '/pelatihan?type=sertifikasi#sertifikasi',
  },
  {
    label: 'Pelatihan Non-Sertifikasi',
    description: 'Workshop teknis & manajemen K3 aplikatif',
    to: '/pelatihan?type=non-sertifikasi#non-sertifikasi',
  },
  {
    label: 'Pendaftaran Kebutuhan Pelatihan',
    description: 'Ajukan pelatihan publik atau in-house perusahaan',
    to: '/pendaftaran',
  },
];

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTrainingOpen, setMobileTrainingOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isPelatihanActive =
    location.pathname.startsWith('/pelatihan') || location.pathname === '/pendaftaran';

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'font-semibold text-[#15549A]' : 'text-[#1E293B] hover:text-[#15549A]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Brand Logo */}
          <Link to="/" aria-label="Beranda Fresh Consultant" className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
            <NavLink to="/" end className={navLinkClass}>
              Beranda
            </NavLink>
            <NavLink to="/tentang-kami" className={navLinkClass}>
              Tentang Kami
            </NavLink>

            {/* Dropdown Pelatihan */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 ${
                  isPelatihanActive
                    ? 'font-semibold text-[#15549A]'
                    : 'text-[#1E293B] hover:text-[#15549A]'
                }`}
              >
                <span>Pelatihan</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-80 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-lg">
                      {trainingDropdownItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 transition-colors duration-200 hover:bg-[#F4F7FB]"
                        >
                          <p className="text-sm font-semibold text-[#1E293B]">{item.label}</p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{item.description}</p>
                        </Link>
                      ))}
                      <div className="mt-1 border-t border-[#E2E8F0] pt-1">
                        <Link
                          to="/pelatihan"
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-lg px-3.5 py-2 text-xs font-semibold text-[#15549A] transition-colors duration-200 hover:bg-[#F4F7FB]"
                        >
                          Lihat Semua Katalog Pelatihan &rarr;
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/artikel" className={navLinkClass}>
              Artikel
            </NavLink>
            <NavLink to="/aktivitas" className={navLinkClass}>
              Aktivitas
            </NavLink>
            <NavLink to="/kontak" className={navLinkClass}>
              Kontak
            </NavLink>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Buka pencarian cepat"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:bg-[#F4F7FB] hover:text-[#15549A]"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <Link
              to="/kontak"
              className="hidden rounded-full bg-[#15549A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:inline-flex"
            >
              Hubungi Kami
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#1E293B] transition-colors duration-200 hover:bg-[#F4F7FB] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-[#E2E8F0] bg-white lg:hidden"
            >
              <nav aria-label="Navigasi mobile" className="space-y-1 px-4 py-4">
                <NavLink
                  to="/"
                  end
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                >
                  Beranda
                </NavLink>
                <NavLink
                  to="/tentang-kami"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                >
                  Tentang Kami
                </NavLink>

                {/* Mobile Pelatihan Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileTrainingOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                  >
                    <span>Pelatihan</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileTrainingOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {mobileTrainingOpen && (
                    <div className="mt-1 space-y-1 border-l-2 border-[#E2E8F0] pl-4 ml-3">
                      <Link
                        to="/pelatihan"
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#15549A] hover:bg-[#F4F7FB]"
                      >
                        Semua Katalog Pelatihan
                      </Link>
                      {trainingDropdownItems.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-lg px-3 py-2 text-sm text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <NavLink
                  to="/artikel"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                >
                  Artikel
                </NavLink>
                <NavLink
                  to="/aktivitas"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                >
                  Aktivitas
                </NavLink>
                <NavLink
                  to="/kontak"
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[#1E293B] hover:bg-[#F4F7FB] hover:text-[#15549A]"
                >
                  Kontak
                </NavLink>

                <div className="pt-3">
                  <Link
                    to="/kontak"
                    className="flex w-full items-center justify-center rounded-full bg-[#15549A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D63B8]"
                  >
                    Hubungi Kami
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
