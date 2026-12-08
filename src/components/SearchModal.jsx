import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowRight, BookOpen, GraduationCap } from 'lucide-react';
import { useAppData } from '../context/DataContext';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { trainings, articles } = useAppData();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const normalized = query.trim().toLowerCase();
  const matchedTrainings = normalized
    ? trainings.filter(
        (t) =>
          t.title.toLowerCase().includes(normalized) ||
          t.category.toLowerCase().includes(normalized) ||
          t.certification.toLowerCase().includes(normalized) ||
          t.location.toLowerCase().includes(normalized)
      )
    : trainings.slice(0, 4);

  const matchedArticles = normalized
    ? articles.filter(
        (a) =>
          a.title.toLowerCase().includes(normalized) ||
          a.category.toLowerCase().includes(normalized) ||
          a.excerpt.toLowerCase().includes(normalized)
      )
    : articles.slice(0, 2);

  const handleGoToSearchPage = (e) => {
    e.preventDefault();
    onClose();
    navigate(`/pelatihan${normalized ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Pencarian cepat pelatihan dan artikel"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-[#06142E]/60 backdrop-blur-[2px]"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xl"
          >
            <form
              onSubmit={handleGoToSearchPage}
              className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5"
            >
              <Search className="h-5 w-5 shrink-0 text-[#64748B]" strokeWidth={1.75} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari pelatihan K3, sertifikasi Kemnaker/BNSP, atau artikel..."
                className="w-full bg-transparent text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-medium text-[#64748B] hover:text-[#1E293B]"
                >
                  Hapus
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pencarian"
                className="rounded-lg p-1.5 text-[#64748B] transition-colors duration-200 hover:bg-[#F4F7FB] hover:text-[#1E293B]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </form>

            <div className="max-h-[65vh] overflow-y-auto p-4 sm:p-5">
              {/* Pelatihan */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {normalized ? `Pelatihan (${matchedTrainings.length})` : 'Program Pelatihan Populer'}
                  </span>
                  <Link
                    to="/pelatihan"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#15549A] hover:text-[#1D63B8]"
                  >
                    Lihat Katalog
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>

                {matchedTrainings.length === 0 ? (
                  <p className="rounded-xl bg-[#F4F7FB] px-4 py-3 text-sm text-[#64748B]">
                    Tidak ditemukan program pelatihan yang sesuai kata kunci &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {matchedTrainings.slice(0, 5).map((item) => (
                      <Link
                        key={item.id}
                        to={`/pelatihan/${item.slug}`}
                        onClick={onClose}
                        className="flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-[#F4F7FB]"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#15549A]/10 text-[#15549A]">
                          <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#1E293B]">
                            {item.shortTitle}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {item.typeLabel} &bull; {item.certification} &bull; {item.method} ({item.location})
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Artikel */}
              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {normalized ? `Artikel (${matchedArticles.length})` : 'Artikel & Regulasi Terbaru'}
                  </span>
                  <Link
                    to="/artikel"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#15549A] hover:text-[#1D63B8]"
                  >
                    Semua Artikel
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>

                {matchedArticles.length === 0 ? (
                  <p className="rounded-xl bg-[#F4F7FB] px-4 py-3 text-sm text-[#64748B]">
                    Tidak ditemukan artikel yang sesuai kata kunci &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {matchedArticles.slice(0, 3).map((article) => (
                      <Link
                        key={article.id}
                        to={`/artikel/${article.slug}`}
                        onClick={onClose}
                        className="flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-200 hover:bg-[#F4F7FB]"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F4F7FB] text-[#64748B]">
                          <BookOpen className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-1 text-sm font-semibold text-[#1E293B]">
                            {article.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {article.category} &bull; {article.date}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
