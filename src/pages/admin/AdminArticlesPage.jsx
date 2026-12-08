import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function AdminArticlesPage() {
  const { articles, addArticle, deleteArticle } = useAppData();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'Regulasi K3',
    author: 'Tim Teknis Fresh Consultant',
    readTime: '5 menit baca',
    image: '/images/training-classroom.jpg',
    excerpt: '',
    contentText: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 5 || form.excerpt.trim().length < 15) {
      showToast({
        type: 'error',
        title: 'Validasi Artikel Gagal',
        message: 'Judul dan ringkasan artikel wajib diisi dengan lengkap.',
      });
      return;
    }

    const slug = `${form.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-')}-${Date.now().toString().slice(-4)}`;

    addArticle({
      id: `art-${Date.now()}`,
      slug,
      title: form.title.trim(),
      category: form.category,
      date: new Date().toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      readTime: form.readTime,
      author: form.author.trim() || 'Tim Teknis Fresh Consultant',
      image: form.image,
      excerpt: form.excerpt.trim(),
      content: form.contentText
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean),
    });

    setModalOpen(false);
    setForm({
      title: '',
      category: 'Regulasi K3',
      author: 'Tim Teknis Fresh Consultant',
      readTime: '5 menit baca',
      image: '/images/training-classroom.jpg',
      excerpt: '',
      contentText: '',
    });
    showToast({
      type: 'success',
      title: 'Artikel Diterbitkan',
      message: 'Artikel edukasi K3 berhasil ditambahkan ke halaman publik.',
    });
  };

  return (
    <AdminLayout
      title="Artikel & Regulasi"
      subtitle="Kelola publikasi edukasi K3 dan pembaruan peraturan ketenagakerjaan"
    >
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
        <p className="text-sm font-medium text-[#64748B]">
          Total <strong className="text-[#1E293B]">{articles.length}</strong> artikel terpublikasi
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15549A] px-5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:text-sm"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Tambah Artikel Baru</span>
        </button>
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
            <thead className="bg-[#06142E] text-white">
              <tr>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Judul Artikel
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Kategori
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Penulis &amp; Tanggal
                </th>
                <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {articles.map((art, idx) => (
                <tr key={art.id} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/60' : ''}>
                  <td className="max-w-md px-4 py-4">
                    <p className="line-clamp-2 font-bold text-[#1E293B]">{art.title}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#64748B]">{art.excerpt}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <span className="inline-flex rounded-full bg-[#15549A]/10 px-3 py-0.5 text-xs font-semibold text-[#15549A]">
                      {art.category}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-xs text-[#64748B]">
                    <p className="font-semibold text-[#1E293B]">{art.author}</p>
                    <p>
                      {art.date} &bull; {art.readTime}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        to={`/artikel/${art.slug}`}
                        target="_blank"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:border-[#15549A] hover:text-[#15549A]"
                      >
                        <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          deleteArticle(art.id);
                          showToast({
                            type: 'success',
                            title: 'Artikel Dihapus',
                            message: 'Artikel telah dihapus dari daftar.',
                          });
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:border-[#DC2626] hover:text-[#DC2626]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#06142E]/70"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#06142E] px-6 py-4 text-white">
                <h2 className="text-lg font-bold text-white">Tambah Artikel K3</h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">Judul Artikel*</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">Kategori</label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm"
                    >
                      <option value="Regulasi K3">Regulasi K3</option>
                      <option value="Manajemen K3">Manajemen K3</option>
                      <option value="Keselamatan Alat">Keselamatan Alat</option>
                      <option value="Tanggap Darurat">Tanggap Darurat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">Penulis</label>
                    <input
                      type="text"
                      value={form.author}
                      onChange={(e) => setForm((p) => ({ ...p, author: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">Ringkasan*</label>
                  <textarea
                    rows={2}
                    value={form.excerpt}
                    onChange={(e) => setForm((p) => ({ ...p, excerpt: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">Isi Artikel</label>
                  <textarea
                    rows={4}
                    value={form.contentText}
                    onChange={(e) => setForm((p) => ({ ...p, contentText: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-[#E2E8F0] px-5 py-2 text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-[#15549A] px-6 py-2 text-xs font-semibold text-white hover:bg-[#1D63B8]"
                  >
                    Terbitkan Artikel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
