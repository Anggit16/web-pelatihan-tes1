import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Target, Compass, ArrowRight } from 'lucide-react';
import { accreditations, companyInfo, instructors } from '../data/company';

const missions = [
  'Menyelenggarakan pembinaan dan sertifikasi K3 sesuai peraturan perundangan ketenagakerjaan secara objektif dan berkualitas.',
  'Menyediakan tenaga instruktur praktisi serta asesor kompetensi berpengalaman di berbagai sektor industri.',
  'Membantu perusahaan membangun budaya kerja aman melalui konsultasi sistem manajemen K3 yang terukur.',
  'Menjaga integritas pelayanan administrasi sertifikasi yang tepat waktu, transparan, dan akuntabel.',
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Split */}
      <section className="bg-[#F4F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:col-span-7"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15549A] px-3.5 py-1 text-xs font-semibold text-white">
                Tentang Kami
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-[#1E293B] sm:text-4xl">
                {companyInfo.legalName} ({companyInfo.brandName})
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                Berpusat di Kota Yogyakarta, {companyInfo.legalName} melalui unit pembinaan{' '}
                <strong>{companyInfo.brandName}</strong> berperan aktif sebagai Perusahaan Jasa
                Keselamatan dan Kesehatan Kerja (PJK3) yang berfokus pada pengembangan kompetensi
                sumber daya manusia K3 di Indonesia.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                Sejak awal berdiri, kami berkomitmen menjembatani kebutuhan kepatuhan regulasi
                keselamatan kerja perusahaan dengan praktik lapangan nyata yang dapat langsung
                diterapkan di lokasi proyek, pabrik, pergudangan, maupun perkantoran.
              </p>
            </motion.div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-card">
                <img
                  src="/images/training-classroom.jpg"
                  alt="Suasana pembinaan K3 Fresh Consultant"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#06142E] p-8 text-white lg:col-span-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#15549A] text-white">
                <Compass className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">Visi Lembaga</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Menjadi lembaga pembinaan, pelatihan, dan konsultasi Keselamatan dan Kesehatan Kerja
                (K3) terpercaya di tingkat nasional yang berkontribusi nyata terhadap penurunan angka
                kecelakaan kerja dan peningkatan daya saing tenaga kerja Indonesia.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F7FB] p-8 lg:col-span-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#15549A] text-white">
                <Target className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#1E293B]">Misi Kami</h2>
              <ul className="mt-4 space-y-3">
                {missions.map((m) => (
                  <li key={m} className="flex items-start gap-3 text-sm leading-relaxed text-[#1E293B]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#15549A]"
                      strokeWidth={1.75}
                    />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Legalitas & Akreditasi */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
              Kredibilitas Resmi
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
              Legalitas &amp; Akreditasi Lembaga
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {accreditations.map((item) => (
              <div
                key={item.code}
                className="flex items-start gap-4 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#15549A]/10 text-[#15549A]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#15549A]">
                    {item.code}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#1E293B]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tim Instruktur & Tenaga Ahli K3 */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                Tim Pengajar Profesional
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
                Instruktur &amp; Tenaga Ahli K3
              </h2>
            </div>
            <Link
              to="/pendaftaran"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15549A] hover:text-[#1D63B8]"
            >
              <span>Konsultasikan Jadwal Instruktur</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {instructors.map((person) => (
              <div
                key={person.name}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#15549A] text-base font-bold text-white">
                    {person.name
                      .split(' ')
                      .filter((w) => !w.includes('.'))
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#1E293B]">{person.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#15549A]">{person.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                    {person.experience}
                  </p>
                </div>

                <div className="mt-4 flex items-start gap-2 border-t border-[#E2E8F0] pt-3 text-xs text-[#1E293B]">
                  <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15549A]" strokeWidth={1.75} />
                  <span>{person.credentials}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
