import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { useAppData } from '../context/DataContext';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const { articles } = useAppData();
  const article = articles.find((a) => a.slug === slug) || articles[0];
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <article className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/artikel"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15549A] hover:text-[#1D63B8]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>Kembali ke Daftar Artikel</span>
        </Link>

        <header className="mt-6">
          <span className="inline-flex rounded-full bg-[#15549A] px-3.5 py-1 text-xs font-semibold text-white">
            {article.category}
          </span>
          <h1 className="mt-4 text-2xl font-bold leading-tight text-[#1E293B] sm:text-4xl">
            {article.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-[#E2E8F0] pb-6 text-xs font-medium text-[#64748B] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" strokeWidth={1.75} />
              {article.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" strokeWidth={1.75} />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" strokeWidth={1.75} />
              {article.readTime}
            </span>
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F4F7FB]">
          <img
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[#1E293B]">
          <p className="rounded-xl border-l-4 border-[#15549A] bg-[#F4F7FB] p-4 font-medium text-[#1E293B]">
            {article.excerpt}
          </p>
          {article.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {/* Artikel Terkait */}
        <section className="mt-14 border-t border-[#E2E8F0] pt-10">
          <h2 className="text-xl font-bold text-[#1E293B]">Artikel Terkait Lainnya</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/artikel/${item.slug}`}
                className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-5 transition-colors duration-200 hover:border-[#15549A] hover:bg-white"
              >
                <span className="text-xs font-semibold text-[#15549A]">{item.category}</span>
                <h3 className="mt-1.5 line-clamp-2 text-base font-bold text-[#1E293B]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#64748B]">
                  {item.date} &bull; {item.readTime}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
