import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  accreditations,
  clientLogos,
  companyStats,
} from '../data/company';
import { useAppData } from '../context/DataContext';
import TrainingCard from '../components/TrainingCard';

export default function HomePage() {
  const { trainings } = useAppData();
  const featuredTrainings = trainings
    .filter((t) => t.type === 'sertifikasi')
    .slice(0, 6);

  return (
    <div>
      {/* Hero Section Korporat */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F4F7FB] px-4 py-1.5 text-xs font-semibold text-[#15549A]">
                <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                PJK3 Resmi KEMNAKER RI &bull; Terdaftar ALPK3 Indonesia
              </span>

              <h1 className="mt-5 text-3xl font-bold leading-tight text-[#1E293B] sm:text-4xl lg:text-[46px]">
                Mitra Pembinaan &amp; Sertifikasi K3 Profesional untuk Industri Indonesia
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
                PT Fresh Galang Mandiri (Fresh Consultant) menyelenggarakan pelatihan sertifikasi
                resmi KEMNAKER RI, skema kompetensi BNSP, dan pembinaan teknis K3 terapan bagi
                perusahaan maupun tenaga kerja profesional.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/pelatihan"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15549A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                >
                  <span>Jelajahi Katalog Pelatihan</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/pendaftaran"
                  className="inline-flex items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-7 py-3.5 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                >
                  Ajukan In-House Training
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F7FB] shadow-card">
                <img
                  src="/images/hero-catalog.jpg"
                  alt="Tim ahli keselamatan kerja PT Fresh Galang Mandiri"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-white px-5 py-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                      Standar Mutu Pelatihan
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#1E293B]">
                      Tersertifikasi ISO 9001 &amp; ISO 45001
                    </p>
                  </div>
                  <Award className="h-6 w-6 text-[#15549A]" strokeWidth={1.75} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistik Singkat */}
      <section className="bg-[#06142E] py-12 text-white sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-white/10 bg-[#081733] p-5"
              >
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-[#93C5FD]">{stat.label}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlight Program Sertifikasi Unggulan */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                Program Sertifikasi Unggulan
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
                Pelatihan &amp; Pembinaan Sertifikasi Resmi
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#64748B]">
                Kurikulum terstandar KEMNAKER RI dan BNSP dengan jadwal reguler publik maupun
                penyesuaian in-house di lokasi proyek perusahaan Anda.
              </p>
            </div>
            <Link
              to="/pelatihan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15549A] hover:text-[#1D63B8]"
            >
              <span>Lihat Seluruh Program</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTrainings.map((item) => (
              <TrainingCard key={item.id} training={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Mengapa Memilih Fresh Consultant */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
              Legalitas &amp; Keunggulan Lembaga
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
              Mengapa Memilih Fresh Consultant
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
              Didukung izin operasional resmi pemerintah, asosiasi profesi nasional, serta sistem
              manajemen mutu berstandar internasional.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {accreditations.map((item) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2 }}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F7FB]/70 p-6"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#15549A] px-3 py-1 text-xs font-bold text-white">
                    {item.code}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#1E293B]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#15549A]">
                  <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                  <span>Terverifikasi Resmi</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Klien Perusahaan & CTA Banner */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
              Dipercaya Berbagai Sektor Industri
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#1E293B] sm:text-2xl">
              Mitra Perusahaan &amp; Instansi Nasional
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {clientLogos.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-4 text-center shadow-card"
              >
                <Building2 className="h-4 w-4 shrink-0 text-[#15549A]" strokeWidth={1.75} />
                <span className="text-xs font-semibold text-[#1E293B] sm:text-sm">{client}</span>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-14 overflow-hidden rounded-2xl bg-[#06142E] p-8 text-white sm:p-10 lg:p-12">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                  <Users className="h-4 w-4" strokeWidth={1.75} />
                  <span>Pendaftaran Kolektif &amp; In-House</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Siap Meningkatkan Kepatuhan K3 di Perusahaan Anda?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Daftarkan peserta publik atau ajukan proposal In-House Training sesuai jadwal dan
                  lokasi operasional perusahaan Anda melalui formulir pendaftaran 3 langkah.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Link
                  to="/pendaftaran"
                  className="inline-flex items-center gap-2 rounded-full bg-[#15549A] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                >
                  <span>Mulai Pendaftaran</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
