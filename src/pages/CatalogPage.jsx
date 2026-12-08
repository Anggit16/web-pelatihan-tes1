import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { useAppData } from '../context/DataContext';
import TrainingCard from '../components/TrainingCard';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 6;

export default function CatalogPage() {
  const { trainings } = useAppData();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialType = searchParams.get('type') || '';

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [appliedSearch, setAppliedSearch] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [methodFilter, setMethodFilter] = useState('Semua');
  const [certFilter, setCertFilter] = useState('Semua');
  const [locationFilter, setLocationFilter] = useState('Semua');
  const [sortBy, setSortBy] = useState('default');

  const [certPage, setCertPage] = useState(1);
  const [nonCertPage, setNonCertPage] = useState(1);

  useEffect(() => {
    const qParam = searchParams.get('q') || '';
    setSearchInput(qParam);
    setAppliedSearch(qParam);
  }, [searchParams]);

  const categories = useMemo(
    () => ['Semua', ...new Set(trainings.map((item) => item.category))],
    [trainings]
  );
  const certifications = useMemo(
    () => ['Semua', ...new Set(trainings.map((item) => item.certification))],
    [trainings]
  );
  const locations = useMemo(
    () => ['Semua', ...new Set(trainings.map((item) => item.location))],
    [trainings]
  );

  const filteredTrainings = useMemo(() => {
    const keyword = (searchInput || appliedSearch).trim().toLowerCase();

    const filtered = trainings.filter((item) => {
      const matchesKeyword =
        !keyword ||
        item.title.toLowerCase().includes(keyword) ||
        item.shortTitle.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword) ||
        item.certification.toLowerCase().includes(keyword) ||
        item.location.toLowerCase().includes(keyword);

      const matchesCategory =
        categoryFilter === 'Semua' || item.category === categoryFilter;
      const matchesMethod =
        methodFilter === 'Semua' || item.method === methodFilter;
      const matchesCert =
        certFilter === 'Semua' || item.certification === certFilter;
      const matchesLocation =
        locationFilter === 'Semua' || item.location === locationFilter;

      return (
        matchesKeyword &&
        matchesCategory &&
        matchesMethod &&
        matchesCert &&
        matchesLocation
      );
    });

    if (sortBy === 'az') {
      return [...filtered].sort((a, b) => a.shortTitle.localeCompare(b.shortTitle));
    }
    if (sortBy === 'za') {
      return [...filtered].sort((a, b) => b.shortTitle.localeCompare(a.shortTitle));
    }
    return filtered;
  }, [
    trainings,
    searchInput,
    appliedSearch,
    categoryFilter,
    methodFilter,
    certFilter,
    locationFilter,
    sortBy,
  ]);

  useEffect(() => {
    setCertPage(1);
    setNonCertPage(1);
  }, [searchInput, categoryFilter, methodFilter, certFilter, locationFilter, sortBy]);

  const sertifikasiList = useMemo(
    () => filteredTrainings.filter((item) => item.type === 'sertifikasi'),
    [filteredTrainings]
  );
  const nonSertifikasiList = useMemo(
    () => filteredTrainings.filter((item) => item.type === 'non-sertifikasi'),
    [filteredTrainings]
  );

  const certTotalPages = Math.ceil(sertifikasiList.length / ITEMS_PER_PAGE);
  const paginatedCert = sertifikasiList.slice(
    (certPage - 1) * ITEMS_PER_PAGE,
    certPage * ITEMS_PER_PAGE
  );

  const nonCertTotalPages = Math.ceil(nonSertifikasiList.length / ITEMS_PER_PAGE);
  const paginatedNonCert = nonSertifikasiList.slice(
    (nonCertPage - 1) * ITEMS_PER_PAGE,
    nonCertPage * ITEMS_PER_PAGE
  );

  const hasActiveFilter =
    searchInput.trim() !== '' ||
    categoryFilter !== 'Semua' ||
    methodFilter !== 'Semua' ||
    certFilter !== 'Semua' ||
    locationFilter !== 'Semua' ||
    sortBy !== 'default';

  const handleResetFilters = () => {
    setSearchInput('');
    setAppliedSearch('');
    setCategoryFilter('Semua');
    setMethodFilter('Semua');
    setCertFilter('Semua');
    setLocationFilter('Semua');
    setSortBy('default');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setAppliedSearch(searchInput);
  };

  return (
    <div>
      {/* Hero Banner Full-Bleed */}
      <section className="relative overflow-hidden bg-[#06142E] py-16 sm:py-20 lg:py-24">
        <img
          src="/images/hero-catalog.jpg"
          alt="Pelatihan dan inspeksi keselamatan kerja K3 industri"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06142E]/95 via-[#06142E]/85 to-[#081733]/70"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl text-left"
          >
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-100">
              Program Pelatihan
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[44px]">
              Kembangkan Kompetensi, Siapkan Diri untuk Tantangan Profesional
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Pilihan program pembinaan sertifikasi resmi KEMNAKER RI, skema kompetensi BNSP, dan
              pelatihan teknis K3 terapan bersama instruktur berpengalaman.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F4F7FB] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleSearchSubmit}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-card sm:p-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  strokeWidth={1.75}
                />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Cari pelatihan atau kompetensi"
                  aria-label="Cari pelatihan atau kompetensi"
                  className="h-12 w-full rounded-full border border-[#E2E8F0] bg-white pl-11 pr-4 text-sm text-[#1E293B] placeholder-[#64748B] transition-colors duration-200 focus:border-[#15549A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#15549A] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
              >
                Cari Pelatihan
              </button>
            </div>

            {/* Filter Dropdowns */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Filter:</span>
              </div>

              <select
                aria-label="Filter Kategori"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'Semua' ? 'Kategori: Semua' : cat}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter Metode"
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              >
                <option value="Semua">Metode: Semua</option>
                <option value="Offline">Offline</option>
                <option value="Online">Online</option>
              </select>

              <select
                aria-label="Filter Sertifikasi"
                value={certFilter}
                onChange={(e) => setCertFilter(e.target.value)}
                className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              >
                {certifications.map((cert) => (
                  <option key={cert} value={cert}>
                    {cert === 'Semua' ? 'Sertifikasi: Semua' : cert}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter Lokasi"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc === 'Semua' ? 'Lokasi: Semua' : loc}
                  </option>
                ))}
              </select>

              <select
                aria-label="Urutkan"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              >
                <option value="default">Urutkan: Jadwal Terdekat</option>
                <option value="az">Urutkan: Judul (A – Z)</option>
                <option value="za">Urutkan: Judul (Z – A)</option>
              </select>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#15549A] transition-colors duration-200 hover:bg-[#EBF3FC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Section Sertifikasi */}
      {(!initialType || initialType === 'sertifikasi' || hasActiveFilter) && (
        <section id="sertifikasi" className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                  Lisensi Resmi &amp; Kompetensi
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
                  Program Pelatihan Sertifikasi
                </h2>
              </div>
              <p className="text-sm text-[#64748B]">
                Menampilkan {sertifikasiList.length} program sertifikasi
              </p>
            </div>

            {paginatedCert.length === 0 ? (
              <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-8 text-center">
                <p className="text-sm font-medium text-[#1E293B]">
                  Tidak ada program sertifikasi yang sesuai dengan filter Anda.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-3 inline-flex items-center rounded-full bg-[#15549A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D63B8]"
                >
                  Tampilkan Semua Program
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedCert.map((item) => (
                  <TrainingCard key={item.id} training={item} />
                ))}
              </div>
            )}

            <Pagination
              currentPage={certPage}
              totalPages={certTotalPages}
              onPageChange={setCertPage}
            />
          </div>
        </section>
      )}

      {/* Section Non-Sertifikasi */}
      {(!initialType || initialType === 'non-sertifikasi' || hasActiveFilter) && (
        <section id="non-sertifikasi" className="bg-[#F4F7FB] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                  Peningkatan Kapabilitas Teknis
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
                  Program Pelatihan Non-Sertifikasi
                </h2>
              </div>
              <p className="text-sm text-[#64748B]">
                Menampilkan {nonSertifikasiList.length} program non-sertifikasi
              </p>
            </div>

            {paginatedNonCert.length === 0 ? (
              <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-white p-8 text-center">
                <p className="text-sm font-medium text-[#1E293B]">
                  Tidak ada program non-sertifikasi yang sesuai dengan filter Anda.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-3 inline-flex items-center rounded-full bg-[#15549A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D63B8]"
                >
                  Tampilkan Semua Program
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedNonCert.map((item) => (
                  <TrainingCard key={item.id} training={item} />
                ))}
              </div>
            )}

            <Pagination
              currentPage={nonCertPage}
              totalPages={nonCertTotalPages}
              onPageChange={setNonCertPage}
            />
          </div>
        </section>
      )}
    </div>
  );
}
