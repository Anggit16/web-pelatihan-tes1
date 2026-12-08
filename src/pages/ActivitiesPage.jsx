import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Users, X, ZoomIn } from 'lucide-react';
import { useAppData } from '../context/DataContext';

export default function ActivitiesPage() {
  const { activities } = useAppData();
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedYear, setSelectedYear] = useState('Semua');
  const [lightboxItem, setLightboxItem] = useState(null);

  const categories = useMemo(
    () => ['Semua', ...new Set(activities.map((item) => item.category))],
    [activities]
  );
  const years = useMemo(
    () => ['Semua', ...new Set(activities.map((item) => item.year))],
    [activities]
  );

  const filteredActivities = useMemo(() => {
    return activities.filter((item) => {
      const matchCat =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchYear = selectedYear === 'Semua' || item.year === selectedYear;
      return matchCat && matchYear;
    });
  }, [activities, selectedCategory, selectedYear]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    if (lightboxItem) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [lightboxItem]);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#06142E] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
            Dokumentasi Lapangan
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Aktivitas Pelatihan &amp; Uji Kompetensi K3
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Dokumentasi pelaksanaan kelas publik, program In-House Training perusahaan mitra,
            simulasi tanggap darurat, dan praktik sertifikasi lapangan bersama Fresh Consultant.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F4F7FB] py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#15549A] text-white'
                      : 'border border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#15549A] hover:text-[#15549A]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Tahun:
            </span>
            <select
              aria-label="Filter tahun aktivitas"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="h-10 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm font-medium text-[#1E293B] focus:border-[#15549A] focus:outline-none"
            >
              {years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr === 'Semua' ? 'Semua Tahun' : yr}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredActivities.length === 0 ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-10 text-center">
              <p className="text-sm font-medium text-[#1E293B]">
                Tidak ada dokumentasi kegiatan untuk filter yang dipilih.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredActivities.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card transition-all duration-200 hover:border-[#1D63B8]/60 hover:shadow-card-hover"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Lihat foto ${item.title}`}
                    className="relative block overflow-hidden text-left"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#15549A] px-3 py-1 text-[11px] font-semibold text-white">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#06142E]/75 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="line-clamp-2 text-base font-bold leading-snug text-[#1E293B]">
                        {item.title}
                      </h2>
                      <p className="mt-2 line-clamp-2 text-sm text-[#64748B]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>{item.participants}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-[#06142E]/80 backdrop-blur-[2px]"
              onClick={() => setLightboxItem(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Tutup lightbox"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#06142E]/80 text-white transition-colors duration-200 hover:bg-[#15549A]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[65vh] w-full object-cover"
              />

              <div className="p-6">
                <span className="inline-flex rounded-full bg-[#15549A] px-3 py-1 text-xs font-semibold text-white">
                  {lightboxItem.category} &bull; {lightboxItem.year}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1E293B] sm:text-xl">
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {lightboxItem.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-[#E2E8F0] pt-3 text-xs font-medium text-[#1E293B]">
                  <span>{lightboxItem.date}</span>
                  <span>&bull; {lightboxItem.location}</span>
                  <span>&bull; {lightboxItem.participants}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
