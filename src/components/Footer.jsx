import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck, Award } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { companyInfo } from '../data/company';

const footerNav = [
  { label: 'Beranda', to: '/' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
  { label: 'Kontak', to: '/kontak' },
  { label: 'Artikel', to: '/artikel' },
  { label: 'Aktivitas', to: '/aktivitas' },
];

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#06142E] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          {/* Kolom 1: Identitas Perusahaan & Badge Akreditasi */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="Fresh Consultant Beranda" className="inline-block">
              <BrandLogo variant="light" />
            </Link>

            <h2 className="mt-5 text-sm font-bold uppercase tracking-wide text-white">
              {companyInfo.legalName}
            </h2>

            <div className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#60A5FA]" strokeWidth={1.75} />
              <p>{companyInfo.address}</p>
            </div>

            {/* Badge Akreditasi & Sertifikasi */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#081733] px-3.5 py-2">
                <ShieldCheck className="h-4 w-4 text-[#60A5FA]" strokeWidth={1.75} />
                <div className="leading-tight">
                  <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    Terdaftar di
                  </span>
                  <span className="text-xs font-bold text-white">ALPK3 INDONESIA</span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#081733] px-3.5 py-2">
                <Award className="h-4 w-4 text-[#60A5FA]" strokeWidth={1.75} />
                <div className="leading-tight">
                  <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    Tersertifikasi
                  </span>
                  <span className="text-xs font-bold text-white">ISO 9001 &amp; 45001</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5">
              {footerNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/pelatihan"
                  className="text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                >
                  Katalog Pelatihan
                </Link>
              </li>
              <li>
                <Link
                  to="/pendaftaran"
                  className="text-sm text-slate-300 transition-colors duration-200 hover:text-white"
                >
                  Pendaftaran Pelatihan
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Butuh Bantuan */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Butuh bantuan?
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Konsultasikan kebutuhan pelatihan dan sertifikasi K3 perusahaan Anda bersama tim kami.
            </p>

            <div className="mt-5 space-y-4">
              <a
                href={companyInfo.phoneHref}
                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#081733] p-3.5 transition-colors duration-200 hover:border-[#1D63B8]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#15549A] text-white transition-colors duration-200 group-hover:bg-[#1D63B8]">
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">Telepon Kantor</span>
                  <span className="text-sm font-semibold text-white">{companyInfo.phone}</span>
                </div>
              </a>

              <a
                href={companyInfo.emailHref}
                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#081733] p-3.5 transition-colors duration-200 hover:border-[#1D63B8]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#15549A] text-white transition-colors duration-200 group-hover:bg-[#1D63B8]">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <span className="block text-xs text-slate-400">Email Resmi</span>
                  <span className="text-sm font-semibold text-white">{companyInfo.email}</span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-xs font-medium tracking-wide text-slate-300">
            {companyInfo.copyright}
          </p>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#081733] text-slate-300 transition-colors duration-200 hover:border-[#1D63B8] hover:bg-[#15549A] hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
