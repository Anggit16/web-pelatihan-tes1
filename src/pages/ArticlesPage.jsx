import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Search, ArrowRight } from 'lucide-react';
import { useAppData } from '../context/DataContext';

export default function ArticlesPage() {
  const { articles } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = useMemo(
    () => ['Semua', ...new Set(articles.map((item) => item.category))],
    [articles]
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === 'Semua' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, searchQuery, selectedCategory]);

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#06142E] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
            Edukasi &amp; Regulasi K3
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Artikel &amp; Pembaruan Ketenagakerjaan
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Referensi regulasi keselamatan kerja, panduan inspeksi lapangan, serta penerapan sistem
            manajemen K3 dari tim instruktur Fresh Consultant.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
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

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari artikel K3..."
              aria-label="Cari artikel K3"
              className="h-11 w-full rounded-full border border-[#E2E8F0] bg-white pl-10 pr-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Grid Artikel */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-10 text-center">
              <p className="text-sm font-medium text-[#1E293B]">
                Belum ada artikel yang cocok dengan pencarian Anda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card transition-all duration-200 hover:border-[#1D63B8]/60 hover:shadow-card-hover"
                >
                  <Link to={`/artikel/${article.slug}`} className="relative block overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#15549A] px-3 py-1 text-[11px] font-semibold text-white">
                      {article.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-4 text-xs text-[#64748B]">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {article.readTime}
                        </span>
                      </div>

                      <h2 className="mt-3 line-clamp-2 text-lg font-bold leading-snug text-[#1E293B] transition-colors duration-200 group-hover:text-[#15549A]">
                        <Link to={`/artikel/${article.slug}`}>{article.title}</Link>
                      </h2>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#64748B]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#E2E8F0] pt-3.5">
                      <Link
                        to={`/artikel/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15549A] hover:text-[#1D63B8]"
                      >
                        <span>Baca Selengkapnya</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
