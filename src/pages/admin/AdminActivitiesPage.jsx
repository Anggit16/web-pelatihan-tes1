import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function AdminActivitiesPage() {
  const { activities, addActivity, deleteActivity } = useAppData();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    title: '',
    category: 'In-House Training',
    year: '2026',
    date: '',
    location: 'Yogyakarta',
    participants: '',
    image: '/images/hero-tkbt.jpg',
    description: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.title.trim().length < 5 || !form.date.trim()) {
      showToast({
        type: 'error',
        title: 'Validasi Gagal',
        message: 'Judul kegiatan dan tanggal pelaksanaan wajib diisi.',
      });
      return;
    }

    addActivity({
      id: `act-${Date.now()}`,
      ...form,
      title: form.title.trim(),
      description: form.description.trim() || form.title.trim(),
    });

    setModalOpen(false);
    setForm({
      title: '',
      category: 'In-House Training',
      year: '2026',
      date: '',
      location: 'Yogyakarta',
      participants: '',
      image: '/images/hero-tkbt.jpg',
      description: '',
    });
    showToast({
      type: 'success',
      title: 'Dokumentasi Ditambahkan',
      message: 'Kegiatan baru telah ditambahkan ke galeri aktivitas publik.',
    });
  };

  return (
    <AdminLayout
      title="Dokumentasi Aktivitas"
      subtitle="Kelola galeri kegiatan pelatihan publik, in-house, dan praktik lapangan K3"
    >
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-card sm:flex-row sm:items-center sm:p-5">
        <p className="text-sm font-medium text-[#64748B]">
          Total <strong className="text-[#1E293B]">{activities.length}</strong> dokumentasi aktivitas
        </p>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15549A] px-5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:text-sm"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>Tambah Dokumentasi</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card"
          >
            <div className="relative">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-[#15549A] px-3 py-0.5 text-[11px] font-semibold text-white">
                {item.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h2 className="line-clamp-2 text-sm font-bold text-[#1E293B]">{item.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#64748B]">{item.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
                <div className="space-y-0.5 text-[11px] text-[#64748B]">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" strokeWidth={1.75} />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" strokeWidth={1.75} />
                    <span>{item.location}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    deleteActivity(item.id);
                    showToast({
                      type: 'success',
                      title: 'Dokumentasi Dihapus',
                      message: 'Item dokumentasi berhasil dihapus.',
                    });
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#64748B] hover:border-[#DC2626] hover:text-[#DC2626]"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        ))}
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
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#06142E] px-6 py-4 text-white">
                <h2 className="text-lg font-bold text-white">Tambah Dokumentasi Aktivitas</h2>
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
                  <label className="block text-xs font-semibold text-[#1E293B]">Judul Kegiatan*</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm"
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
                      <option value="In-House Training">In-House Training</option>
                      <option value="Pelatihan Publik">Pelatihan Publik</option>
                      <option value="Praktik Lapangan">Praktik Lapangan</option>
                      <option value="Uji Kompetensi">Uji Kompetensi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">Tanggal*</label>
                    <input
                      type="text"
                      value={form.date}
                      onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                      placeholder="12 Mei 2026"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">Lokasi</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">Foto</label>
                    <select
                      value={form.image}
                      onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm"
                    >
                      <option value="/images/hero-tkbt.jpg">Praktik TKBT</option>
                      <option value="/images/training-fire.jpg">Simulasi APAR</option>
                      <option value="/images/training-forklift.jpg">Operator Forklift</option>
                      <option value="/images/training-classroom.jpg">Kelas Seminar</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">Deskripsi</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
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
                    Simpan Dokumentasi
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
