import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Edit3,
  ExternalLink,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

const imageOptions = [
  { label: 'Foto Lapangan TKBT / Ketinggian', value: '/images/hero-tkbt.jpg' },
  { label: 'Foto Inspeksi K3 Industri', value: '/images/hero-catalog.jpg' },
  { label: 'Foto Kelas Pembinaan K3', value: '/images/training-classroom.jpg' },
  { label: 'Foto Praktik Pemadaman Api (APAR)', value: '/images/training-fire.jpg' },
  { label: 'Foto Operator Forklift / Alat Berat', value: '/images/training-forklift.jpg' },
  { label: 'Foto Koordinator K3 Lapangan', value: '/images/wizard-panel.jpg' },
];

const categoryOptions = [
  'K3 Ketinggian',
  'Manajemen K3',
  'Kesehatan Kerja',
  'Tanggap Darurat',
  'Alat Berat & PAA',
  'K3 Konstruksi',
  'K3 Listrik',
  'K3 Ruang Terbatas',
  'Manajemen Risiko',
  'Keselamatan Mekanik',
  'Lingkungan & B3',
];

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function createUniqueSlug(text, items, currentId = null) {
  const base = slugify(text) || 'pelatihan';
  const existingSlugs = new Set(
    items.filter((item) => item.id !== currentId).map((item) => item.slug)
  );
  let slug = base;
  let suffix = 2;

  while (existingSlugs.has(slug)) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }

  return slug;
}

function createEmptyForm() {
  return {
    title: '',
    shortTitle: '',
    type: 'sertifikasi',
    category: 'Manajemen K3',
    certification: 'KEMNAKER RI',
    method: 'Offline',
    location: 'Yogyakarta',
    dateRange: '',
    duration: '4 Hari (40 JP)',
    price: 'Rp 4.500.000',
    quota: '20 Peserta',
    image: '/images/hero-catalog.jpg',
    summary: '',
    descriptionText: '',
    requirementsText:
      'Pendidikan minimal SLTA / Sederajat\nSurat keterangan sehat dari dokter\nFotokopi KTP dan pas foto latar merah',
    facilitiesText:
      'Sertifikat & Lisensi Resmi sesuai lembaga penerbit\nModul materi pelatihan cetak & digital\nTraining kit & konsumsi selama pembinaan offline',
    modules: [
      {
        title: 'Modul 1: Peraturan Perundangan & Dasar K3',
        duration: '6 JP',
        topicsText: 'Undang-Undang No. 1 Tahun 1970\nKewajiban dan kewenangan tenaga kerja K3',
      },
      {
        title: 'Modul 2: Penerapan Teknis & Praktik Lapangan',
        duration: '12 JP',
        topicsText: 'Identifikasi bahaya dan pengendalian risiko\nSimulasi studi kasus lapangan',
      },
    ],
  };
}

export default function AdminTrainingsPage() {
  const { trainings, addTraining, updateTraining, deleteTraining } = useAppData();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('Semua');
  const [methodFilter, setMethodFilter] = useState('Semua');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(createEmptyForm);
  const [errors, setErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (searchParams.get('action') === 'create') {
      openCreateModal();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filteredTrainings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return trainings.filter((item) => {
      const matchType = typeFilter === 'Semua' || item.type === typeFilter;
      const matchMethod = methodFilter === 'Semua' || item.method === methodFilter;
      const matchQ =
        !q ||
        String(item.title || '').toLowerCase().includes(q) ||
        String(item.shortTitle || '').toLowerCase().includes(q) ||
        String(item.category || '').toLowerCase().includes(q) ||
        String(item.certification || '').toLowerCase().includes(q) ||
        String(item.location || '').toLowerCase().includes(q);
      return matchType && matchMethod && matchQ;
    });
  }, [trainings, searchQuery, typeFilter, methodFilter]);

  function openCreateModal() {
    setEditingId(null);
    setFormState(createEmptyForm());
    setErrors({});
    setModalOpen(true);
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setFormState({
      title: item.title || '',
      shortTitle: item.shortTitle || '',
      type: item.type || 'sertifikasi',
      category: item.category || 'Manajemen K3',
      certification: item.certification || 'KEMNAKER RI',
      method: item.method || 'Offline',
      location: item.location || '',
      dateRange: item.dateRange || '',
      duration: item.duration || '',
      price: item.price || '',
      quota: item.quota || '',
      image: item.image || '/images/hero-catalog.jpg',
      summary: item.summary || '',
      descriptionText: Array.isArray(item.description) ? item.description.join('\n\n') : '',
      requirementsText: Array.isArray(item.requirements) ? item.requirements.join('\n') : '',
      facilitiesText: Array.isArray(item.facilities) ? item.facilities.join('\n') : '',
      modules: Array.isArray(item.modules)
        ? item.modules.map((m) => ({
            title: m.title,
            duration: m.duration,
            topicsText: Array.isArray(m.topics) ? m.topics.join('\n') : '',
          }))
        : [],
    });
    setErrors({});
    setModalOpen(true);
  }

  const handleModuleChange = (idx, field, value) => {
    setFormState((prev) => ({
      ...prev,
      modules: prev.modules.map((mod, i) => (i === idx ? { ...mod, [field]: value } : mod)),
    }));
  };

  const handleAddModule = () => {
    setFormState((prev) => ({
      ...prev,
      modules: [
        ...prev.modules,
        {
          title: `Modul ${prev.modules.length + 1}: Materi Lanjutan`,
          duration: '4 JP',
          topicsText: 'Pokok bahasan utama',
        },
      ],
    }));
  };

  const handleRemoveModule = (idx) => {
    setFormState((prev) => ({
      ...prev,
      modules: prev.modules.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const errs = {};

    if (formState.title.trim().length < 5) {
      errs.title = 'Judul lengkap pelatihan wajib diisi (minimal 5 karakter).';
    }
    if (formState.shortTitle.trim().length < 3) {
      errs.shortTitle = 'Judul singkat untuk kartu katalog wajib diisi.';
    }
    if (formState.location.trim().length < 2) {
      errs.location = 'Lokasi kota atau daring wajib diisi.';
    }
    if (formState.dateRange.trim().length < 3) {
      errs.dateRange = 'Rentang tanggal pelaksanaan wajib diisi.';
    }
    if (formState.price.trim().length < 3) {
      errs.price = 'Biaya investasi wajib diisi.';
    }
    if (formState.summary.trim().length < 15) {
      errs.summary = 'Ringkasan singkat program minimal 15 karakter.';
    }

    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      showToast({
        type: 'error',
        title: 'Validasi Data Pelatihan Gagal',
        message: 'Lengkapi seluruh kolom bertanda bintang (*) sebelum menyimpan.',
      });
      return;
    }

    const descriptionArr = formState.descriptionText
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const requirementsArr = formState.requirementsText
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const facilitiesArr = formState.facilitiesText
      .split(/\n+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const formattedModules = formState.modules
      .filter((m) => m.title.trim())
      .map((m) => ({
        title: m.title.trim(),
        duration: m.duration.trim() || '4 JP',
        topics: m.topicsText
          .split(/\n+/)
          .map((t) => t.trim())
          .filter(Boolean),
      }));

    const payload = {
      title: formState.title.trim(),
      shortTitle: formState.shortTitle.trim(),
      type: formState.type,
      typeLabel: formState.type === 'sertifikasi' ? 'Sertifikasi' : 'Non-Sertifikasi',
      category: formState.category,
      certification: formState.certification,
      method: formState.method,
      location: formState.location.trim(),
      dateRange: formState.dateRange.trim(),
      duration: formState.duration.trim() || '3 Hari (30 JP)',
      price: formState.price.trim(),
      quota: formState.quota.trim() || '20 Peserta',
      image: formState.image,
      summary: formState.summary.trim(),
      description:
        descriptionArr.length > 0 ? descriptionArr : [formState.summary.trim()],
      modules: formattedModules,
      requirements: requirementsArr,
      facilities: facilitiesArr,
      trainingMethods: [
        {
          title: 'Pemaparan Interaktif & Regulasi (45%)',
          detail: 'Penyampaian materi oleh instruktur bersertifikat dan diskusi studi kasus.',
        },
        {
          title: 'Praktik & Evaluasi Kompetensi (55%)',
          detail: 'Simulasi penerapan teknis di lapangan dan ujian akhir peserta.',
        },
      ],
      schedules: [
        {
          batch: 'Batch Terdekat 2026',
          date: formState.dateRange.trim(),
          location: formState.location.trim(),
          method: formState.method,
          status: 'Tersedia',
        },
        {
          batch: 'In-House Corporate',
          date: 'Menyesuaikan Jadwal Perusahaan',
          location: 'Lokasi Klien (Seluruh Indonesia)',
          method: 'Offline / In-House',
          status: 'Tersedia',
        },
      ],
    };

    setIsSaving(true);
    try {
      if (editingId) {
        const existingTraining = trainings.find((item) => item.id === editingId);
        const shortTitleChanged = existingTraining?.shortTitle?.trim() !== payload.shortTitle;
        await updateTraining(editingId, {
          ...payload,
          slug: shortTitleChanged
            ? createUniqueSlug(payload.shortTitle, trainings, editingId)
            : existingTraining?.slug || createUniqueSlug(payload.shortTitle, trainings, editingId),
        });
        showToast({
          type: 'success',
          title: 'Data Pelatihan Diperbarui',
          message: `Program "${payload.shortTitle}" berhasil diperbarui dan ditampilkan di katalog.`,
        });
      } else {
        const generatedId =
          typeof crypto !== 'undefined' && crypto.randomUUID
            ? `training-${crypto.randomUUID()}`
            : `training-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        const newRecord = {
          id: generatedId,
          slug: createUniqueSlug(payload.shortTitle, trainings),
          ...payload,
        };
        await addTraining(newRecord);
        showToast({
          type: 'success',
          title: 'Program Pelatihan Ditambahkan',
          message: `Program "${payload.shortTitle}" kini tersedia pada katalog publik.`,
        });
      }

      setModalOpen(false);
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Perubahan Belum Tersimpan',
        message: error.message || 'Periksa koneksi backend dan konfigurasi database, lalu coba lagi.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteTraining(deleteTarget.id);
      showToast({
        type: 'success',
        title: 'Pelatihan Dihapus',
        message: `Program "${deleteTarget.shortTitle}" telah dihapus dari katalog.`,
      });
      setDeleteTarget(null);
    } catch (error) {
      showToast({
        type: 'error',
        title: 'Pelatihan Belum Terhapus',
        message: error.message || 'Periksa koneksi backend dan coba kembali.',
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AdminLayout
      title="Data Pelatihan"
      subtitle="Tambah, perbarui, dan kelola katalog program pelatihan sertifikasi & non-sertifikasi"
    >
      {/* Toolbar Pencarian & Filter */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul, kategori, kota..."
                className="h-10 w-full rounded-full border border-[#E2E8F0] bg-[#F4F7FB] pl-10 pr-4 text-xs text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            <select
              aria-label="Filter tipe program"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:outline-none sm:text-sm"
            >
              <option value="Semua">Tipe: Semua</option>
              <option value="sertifikasi">Sertifikasi</option>
              <option value="non-sertifikasi">Non-Sertifikasi</option>
            </select>

            <select
              aria-label="Filter metode"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:outline-none sm:text-sm"
            >
              <option value="Semua">Metode: Semua</option>
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
            </select>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#15549A] px-5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:text-sm"
          >
            <Plus className="h-4 w-4" strokeWidth={2} />
            <span>Tambah Pelatihan Baru</span>
          </button>
        </div>
      </div>

      {/* Tabel Data Pelatihan */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
            <thead className="bg-[#06142E] text-white">
              <tr>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Program Pelatihan
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Tipe &amp; Kategori
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Metode
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Jadwal &amp; Lokasi
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Investasi
                </th>
                <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {filteredTrainings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#64748B]">
                    Tidak ada data pelatihan yang sesuai pencarian.
                  </td>
                </tr>
              ) : (
                filteredTrainings.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/60' : ''}>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.shortTitle}
                          className="h-12 w-16 shrink-0 rounded-lg border border-[#E2E8F0] object-cover"
                        />
                        <div className="min-w-0 max-w-xs">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#15549A]">
                            {item.certification}
                          </span>
                          <p className="line-clamp-2 text-sm font-bold text-[#1E293B]">
                            {item.shortTitle}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="text-xs font-semibold text-[#1E293B]">{item.typeLabel}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">{item.category}</p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span className="inline-flex rounded-full bg-[#15549A] px-3 py-0.5 text-xs font-semibold text-white">
                        {item.method}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="text-xs font-semibold text-[#1E293B]">{item.dateRange}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {item.location} &bull; {item.duration}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-xs font-bold text-[#1E293B]">
                      {item.price}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/pelatihan/${item.slug}`}
                          target="_blank"
                          title="Lihat di halaman publik"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                        >
                          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                        </Link>

                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          title="Edit pelatihan"
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                        >
                          <Edit3 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          title="Hapus pelatihan"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] transition-colors duration-200 hover:border-[#DC2626] hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah / Edit Pelatihan */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#06142E]/75"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] bg-[#06142E] px-6 py-4 text-white">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {editingId ? 'Edit Data Pelatihan' : 'Tambah Program Pelatihan Baru'}
                  </h2>
                  <p className="text-xs text-slate-300">
                    Data akan langsung tersinkronisasi dengan halaman katalog &amp; detail publik.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Tutup form pelatihan"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <form onSubmit={handleSave} noValidate className="space-y-6 p-6">
                {/* Bagian 1: Informasi Dasar */}
                <div>
                  <h3 className="border-b border-[#E2E8F0] pb-2 text-sm font-bold uppercase tracking-wider text-[#15549A]">
                    1. Informasi Program
                  </h3>
                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Judul Lengkap Pelatihan<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formState.title}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, title: e.target.value }))
                        }
                        placeholder="Contoh: Pembinaan dan Sertifikasi Ahli K3 Kimia by KEMNAKER RI"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                      {errors.title && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.title}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Judul Singkat (Kartu Katalog)<span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          type="text"
                          value={formState.shortTitle}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, shortTitle: e.target.value }))
                          }
                          placeholder="Contoh: Ahli K3 Kimia by KEMNAKER RI"
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                        />
                        {errors.shortTitle && (
                          <p className="mt-1 text-xs text-[#DC2626]">{errors.shortTitle}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Tipe Program<span className="text-[#DC2626]">*</span>
                        </label>
                        <select
                          value={formState.type}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, type: e.target.value }))
                          }
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                        >
                          <option value="sertifikasi">Sertifikasi</option>
                          <option value="non-sertifikasi">Non-Sertifikasi</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Kategori Bidang
                        </label>
                        <select
                          value={formState.category}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, category: e.target.value }))
                          }
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                        >
                          {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Lembaga Sertifikasi
                        </label>
                        <select
                          value={formState.certification}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, certification: e.target.value }))
                          }
                          className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                        >
                          <option value="KEMNAKER RI">KEMNAKER RI</option>
                          <option value="BNSP">BNSP</option>
                          <option value="Fresh Consultant">Fresh Consultant</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bagian 2: Pelaksanaan, Biaya & Gambar */}
                <div>
                  <h3 className="border-b border-[#E2E8F0] pb-2 text-sm font-bold uppercase tracking-wider text-[#15549A]">
                    2. Jadwal, Metode &amp; Media
                  </h3>
                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Metode Pelaksanaan
                      </label>
                      <select
                        value={formState.method}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, method: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      >
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Lokasi Kota<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formState.location}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, location: e.target.value }))
                        }
                        placeholder="Yogyakarta / Daring Nasional"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                      {errors.location && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.location}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Tanggal Pelaksanaan<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formState.dateRange}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, dateRange: e.target.value }))
                        }
                        placeholder="Contoh: 20 – 23 Juli 2026"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                      {errors.dateRange && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.dateRange}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Durasi (Hari / JP)
                      </label>
                      <input
                        type="text"
                        value={formState.duration}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, duration: e.target.value }))
                        }
                        placeholder="4 Hari (40 JP)"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Biaya Investasi<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        type="text"
                        value={formState.price}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, price: e.target.value }))
                        }
                        placeholder="Rp 4.500.000"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                      {errors.price && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.price}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Kuota Maksimal
                      </label>
                      <input
                        type="text"
                        value={formState.quota}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, quota: e.target.value }))
                        }
                        placeholder="20 Peserta"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="flex-1">
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Foto Sampul Program
                      </label>
                      <select
                        value={formState.image}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, image: e.target.value }))
                        }
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                      >
                        {imageOptions.map((img) => (
                          <option key={img.value} value={img.value}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <img
                      src={formState.image}
                      alt="Pratinjau sampul"
                      className="h-16 w-28 shrink-0 rounded-xl border border-[#E2E8F0] object-cover"
                    />
                  </div>
                </div>

                {/* Bagian 3: Ringkasan, Deskripsi & Kurikulum */}
                <div>
                  <h3 className="border-b border-[#E2E8F0] pb-2 text-sm font-bold uppercase tracking-wider text-[#15549A]">
                    3. Deskripsi &amp; Modul Kurikulum
                  </h3>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Ringkasan Singkat<span className="text-[#DC2626]">*</span>
                      </label>
                      <textarea
                        rows={2}
                        value={formState.summary}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, summary: e.target.value }))
                        }
                        placeholder="Ringkasan kompetensi utama yang dicapai peserta..."
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                      {errors.summary && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.summary}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#1E293B]">
                        Deskripsi Lengkap (pisahkan paragraf dengan Enter)
                      </label>
                      <textarea
                        rows={3}
                        value={formState.descriptionText}
                        onChange={(e) =>
                          setFormState((p) => ({ ...p, descriptionText: e.target.value }))
                        }
                        placeholder="Penjelasan regulasi, tujuan pelatihan, dan cakupan praktik..."
                        className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Persyaratan Peserta (1 poin per baris)
                        </label>
                        <textarea
                          rows={3}
                          value={formState.requirementsText}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, requirementsText: e.target.value }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-xs focus:border-[#15549A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#1E293B]">
                          Fasilitas Peserta (1 poin per baris)
                        </label>
                        <textarea
                          rows={3}
                          value={formState.facilitiesText}
                          onChange={(e) =>
                            setFormState((p) => ({ ...p, facilitiesText: e.target.value }))
                          }
                          className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-xs focus:border-[#15549A] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Modul Builder */}
                    <div>
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-[#1E293B]">
                          Modul Materi yang Dipelajari
                        </label>
                        <button
                          type="button"
                          onClick={handleAddModule}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#15549A] hover:underline"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Tambah Modul</span>
                        </button>
                      </div>

                      <div className="mt-2 space-y-3">
                        {formState.modules.map((mod, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-3.5"
                          >
                            <div className="flex flex-col gap-2 sm:flex-row">
                              <input
                                type="text"
                                value={mod.title}
                                onChange={(e) =>
                                  handleModuleChange(idx, 'title', e.target.value)
                                }
                                placeholder="Judul Modul"
                                className="h-9 flex-1 rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs font-semibold focus:border-[#15549A] focus:outline-none"
                              />
                              <input
                                type="text"
                                value={mod.duration}
                                onChange={(e) =>
                                  handleModuleChange(idx, 'duration', e.target.value)
                                }
                                placeholder="Durasi (misal 6 JP)"
                                className="h-9 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-xs sm:w-28 focus:border-[#15549A] focus:outline-none"
                              />
                              {formState.modules.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleRemoveModule(idx)}
                                  className="inline-flex h-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#DC2626] hover:bg-[#DC2626]/5"
                                >
                                  Hapus
                                </button>
                              )}
                            </div>
                            <textarea
                              rows={2}
                              value={mod.topicsText}
                              onChange={(e) =>
                                handleModuleChange(idx, 'topicsText', e.target.value)
                              }
                              placeholder="Topik bahasan (1 baris per poin)"
                              className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-white p-2.5 text-xs focus:border-[#15549A] focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-full border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-[#F4F7FB]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="rounded-full bg-[#15549A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D63B8]"
                  >
                    {isSaving
                      ? 'Menyimpan...'
                      : editingId
                        ? 'Simpan Perubahan'
                        : 'Simpan & Publikasikan'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Konfirmasi Hapus */}
      <AnimatePresence>
        {deleteTarget && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#06142E]/70"
              onClick={() => setDeleteTarget(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            >
              <h3 className="text-lg font-bold text-[#1E293B]">Hapus Program Pelatihan?</h3>
              <p className="mt-2 text-sm text-[#64748B]">
                Program <strong>{deleteTarget.shortTitle}</strong> akan dihapus dari daftar admin
                dan katalog publik.
              </p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#1E293B] hover:bg-[#F4F7FB]"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={confirmDelete}
                  disabled={isDeleting}
                  className="rounded-full bg-[#DC2626] px-5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isDeleting ? 'Menghapus...' : 'Ya, Hapus Program'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminLayout>
  );
}
