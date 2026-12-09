import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Eye,
  Mail,
  Plus,
  Search,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { isPositiveInteger, isValidEmail, isValidPhone } from '../../utils/validation';

const statusTabs = ['Semua', 'Menunggu', 'Diterima', 'Ditolak'];

export default function AdminRegistrationsPage() {
  const {
    registrations,
    registrationsLoading,
    trainings,
    addRegistration,
    updateRegistrationStatus,
    deleteRegistration,
  } = useAppData();
  const { showToast } = useToast();

  const [statusFilter, setStatusFilter] = useState('Semua');
  const [methodFilter, setMethodFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailItem, setDetailItem] = useState(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [busyRegistrationId, setBusyRegistrationId] = useState(null);
  const [isSavingManual, setIsSavingManual] = useState(false);

  // Form Input Pendaftaran Manual (dari WhatsApp/Telepon)
  const [manualForm, setManualForm] = useState({
    trainingTitle: trainings[0]?.title || '',
    applicantName: '',
    companyName: '',
    email: '',
    phone: '',
    participants: '1',
    method: 'Offline',
    cityLocation: 'Yogyakarta',
    preferredDate: '',
    notes: '',
  });
  const [manualErrors, setManualErrors] = useState({});

  useEffect(() => {
    if (trainings.length === 0) return;
    setManualForm((previous) =>
      previous.trainingTitle ? previous : { ...previous, trainingTitle: trainings[0].title }
    );
  }, [trainings]);

  const filteredList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return registrations.filter((item) => {
      const matchStatus = statusFilter === 'Semua' || item.status === statusFilter;
      const matchMethod = methodFilter === 'Semua' || item.method === methodFilter;
      const matchQuery =
        !q ||
        String(item.id).toLowerCase().includes(q) ||
        String(item.applicantName || '').toLowerCase().includes(q) ||
        String(item.companyName || '').toLowerCase().includes(q) ||
        String(item.trainingTitle || '').toLowerCase().includes(q);
      return matchStatus && matchMethod && matchQuery;
    });
  }, [registrations, statusFilter, methodFilter, searchQuery]);

  const handleStatusChange = async (item, newStatus) => {
    setBusyRegistrationId(item.id);
    try {
      const response = await updateRegistrationStatus(item.id, newStatus);
      setDetailItem((current) =>
        current?.id === item.id ? response.data : current
      );
      showToast({
        type: response.email_sent === false ? 'error' : newStatus === 'Ditolak' ? 'error' : 'success',
        title: response.email_sent === false ? 'Status Tersimpan, Email Gagal' : `Status Diperbarui: ${newStatus}`,
        message: response.email_message || `Data ${item.id} telah ditandai ${newStatus}.`,
      });
    } catch (error) {
      showToast({ type: 'error', title: 'Status Belum Tersimpan', message: error.message });
    } finally {
      setBusyRegistrationId(null);
    }
  };

  const handleDelete = async (item) => {
    setBusyRegistrationId(item.id);
    try {
      await deleteRegistration(item.id);
      if (detailItem?.id === item.id) setDetailItem(null);
      showToast({ type: 'success', title: 'Data Dihapus', message: `Pendaftaran ${item.id} telah dihapus dari database.` });
    } catch (error) {
      showToast({ type: 'error', title: 'Data Belum Dihapus', message: error.message });
    } finally {
      setBusyRegistrationId(null);
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (manualForm.applicantName.trim().length < 3) {
      errs.applicantName = 'Nama pemohon/PIC wajib diisi (min. 3 karakter).';
    }
    if (manualForm.companyName.trim().length < 2) {
      errs.companyName = 'Nama perusahaan wajib diisi.';
    }
    if (!isValidEmail(manualForm.email)) {
      errs.email = 'Format email tidak valid.';
    }
    if (!isValidPhone(manualForm.phone)) {
      errs.phone = 'Nomor telepon/WhatsApp minimal 10 digit.';
    }
    if (!isPositiveInteger(manualForm.participants)) {
      errs.participants = 'Jumlah peserta minimal 1.';
    }

    setManualErrors(errs);
    if (Object.keys(errs).length > 0) {
      showToast({
        type: 'error',
        title: 'Validasi Gagal',
        message: 'Periksa kembali kolom wajib pada formulir input manual.',
      });
      return;
    }

    setIsSavingManual(true);
    try {
      const created = await addRegistration({
        ...manualForm,
        participants: Number(manualForm.participants),
        source: 'Input Admin',
      });

      setManualModalOpen(false);
      setManualErrors({});
      setManualForm({
        trainingTitle: trainings[0]?.title || '',
        applicantName: '',
        companyName: '',
        email: '',
        phone: '',
        participants: '1',
        method: 'Offline',
        cityLocation: 'Yogyakarta',
        preferredDate: '',
        notes: '',
      });
      showToast({
        type: 'success',
        title: 'Pendaftaran Manual Dicatat',
        message: `Data ${created.id} (${created.companyName}) disimpan dengan status Menunggu.`,
      });
    } catch (error) {
      showToast({ type: 'error', title: 'Pendaftaran Belum Tersimpan', message: error.message });
    } finally {
      setIsSavingManual(false);
    }
  };

  return (
    <AdminLayout
      title="Pendaftaran Masuk"
      subtitle="Terima, verifikasi, atau input pendaftaran peserta publik dan In-House Training"
    >
      {/* Toolbar Filter */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {statusTabs.map((tab) => {
              const count =
                tab === 'Semua'
                  ? registrations.length
                  : registrations.filter((r) => r.status === tab).length;
              const isActive = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#15549A] text-white'
                      : 'border border-[#E2E8F0] bg-[#F4F7FB] text-[#1E293B] hover:border-[#15549A] hover:text-[#15549A]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[11px] ${
                      isActive ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Manual Input */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, perusahaan, ID..."
                className="h-10 w-full rounded-full border border-[#E2E8F0] bg-[#F4F7FB] pl-10 pr-4 text-xs text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>

            <select
              aria-label="Filter metode"
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-3 text-xs font-medium text-[#1E293B] focus:border-[#15549A] focus:outline-none sm:text-sm"
            >
              <option value="Semua">Semua Metode</option>
              <option value="Offline">Offline</option>
              <option value="Online">Online</option>
              <option value="In-House">In-House</option>
            </select>

            <button
              type="button"
              onClick={() => setManualModalOpen(true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#15549A] px-4 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] sm:text-sm"
            >
              <Plus className="h-4 w-4" strokeWidth={2} />
              <span>Input Pendaftaran Manual</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabel Data Pendaftaran */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
            <thead className="bg-[#06142E] text-white">
              <tr>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  ID &amp; Sumber
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Pemohon &amp; Kontak
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Program Pelatihan
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Peserta &amp; Metode
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3.5 text-right text-xs font-semibold uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] bg-white">
              {filteredList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-sm text-[#64748B]">
                    {registrationsLoading ? 'Memuat data pendaftaran...' : 'Tidak ada data pendaftaran yang sesuai filter saat ini.'}
                  </td>
                </tr>
              ) : (
                filteredList.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/60' : ''}>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="text-xs font-bold text-[#15549A]">{item.id}</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">{item.source}</p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">{item.createdAt}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-bold text-[#1E293B]">{item.applicantName}</p>
                      <p className="text-xs font-medium text-[#1E293B]">{item.companyName}</p>
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {item.phone} &bull; {item.email}
                      </p>
                    </td>
                    <td className="max-w-xs px-4 py-4">
                      <p className="line-clamp-2 text-xs font-semibold leading-relaxed text-[#1E293B] sm:text-sm">
                        {item.trainingTitle}
                      </p>
                      {item.cityLocation && (
                        <p className="mt-0.5 text-xs text-[#64748B]">
                          Lokasi: {item.cityLocation}
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="text-sm font-bold text-[#1E293B]">
                        {item.participants} Orang
                      </p>
                      <span className="mt-1 inline-flex rounded-full bg-[#F4F7FB] px-2.5 py-0.5 text-[11px] font-semibold text-[#15549A]">
                        {item.method}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === 'Diterima'
                            ? 'bg-[#16A34A]/10 text-[#15803D]'
                            : item.status === 'Ditolak'
                            ? 'bg-[#DC2626]/10 text-[#B91C1C]'
                            : 'bg-[#15549A]/10 text-[#15549A]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          title="Lihat detail pengajuan"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                        >
                          <Eye className="h-4 w-4" strokeWidth={1.75} />
                        </button>

                        {item.status !== 'Diterima' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item, 'Diterima')}
                            title="Terima pendaftaran"
                            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#16A34A] px-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#15803D]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Terima</span>
                          </button>
                        )}

                        {item.status !== 'Ditolak' && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item, 'Ditolak')}
                            title="Tolak pendaftaran"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#64748B] transition-colors duration-200 hover:border-[#DC2626] hover:text-[#DC2626]"
                          >
                            <XCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Tolak</span>
                          </button>
                        )}

                        {['Diterima', 'Ditolak'].includes(item.status) && !item.statusEmailSentAt && (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item, item.status)}
                            disabled={busyRegistrationId === item.id}
                            title="Kirim ulang email status"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 text-xs font-semibold text-[#15549A] transition-colors duration-200 hover:border-[#15549A] disabled:opacity-50"
                          >
                            <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Kirim ulang</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Hapus data"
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

      {/* Modal Detail Pendaftaran */}
      <AnimatePresence>
        {detailItem && (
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
              onClick={() => setDetailItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#06142E] px-6 py-4 text-white">
                <div>
                  <span className="text-xs font-semibold text-[#93C5FD]">{detailItem.id}</span>
                  <h2 className="text-lg font-bold text-white">Detail Pendaftaran Masuk</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailItem(null)}
                  aria-label="Tutup modal detail"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="space-y-4 p-6 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Program Pelatihan
                  </p>
                  <p className="mt-1 font-bold text-[#1E293B]">{detailItem.trainingTitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-[#64748B]">Nama Pemohon / PIC</p>
                    <p className="font-semibold text-[#1E293B]">{detailItem.applicantName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Perusahaan</p>
                    <p className="font-semibold text-[#1E293B]">{detailItem.companyName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Email</p>
                    <p className="font-semibold text-[#1E293B]">{detailItem.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">No. HP / WhatsApp</p>
                    <p className="font-semibold text-[#1E293B]">{detailItem.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Jumlah Peserta &amp; Metode</p>
                    <p className="font-semibold text-[#1E293B]">
                      {detailItem.participants} Orang &bull; {detailItem.method}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748B]">Lokasi / Estimasi Tanggal</p>
                    <p className="font-semibold text-[#1E293B]">
                      {detailItem.cityLocation || '-'} ({detailItem.preferredDate || 'Fleksibel'})
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Catatan Pemohon
                  </p>
                  <p className="mt-1 rounded-xl border border-[#E2E8F0] p-3 text-sm text-[#1E293B]">
                    {detailItem.notes || 'Tidak ada catatan tambahan.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                  <span className="text-xs font-medium text-[#64748B]">
                    Status saat ini:{' '}
                    <strong className="text-[#1E293B]">{detailItem.status}</strong>
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(detailItem, 'Ditolak')}
                      className="rounded-full border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#64748B] hover:border-[#DC2626] hover:text-[#DC2626]"
                    >
                      Tolak
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(detailItem, 'Diterima')}
                      className="rounded-full bg-[#16A34A] px-5 py-2 text-xs font-semibold text-white hover:bg-[#15803D]"
                    >
                      Terima Pendaftaran
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal Input Pendaftaran Manual */}
      <AnimatePresence>
        {manualModalOpen && (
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
              onClick={() => setManualModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
                <div>
                  <h2 className="text-lg font-bold text-[#1E293B]">Input Pendaftaran Manual</h2>
                  <p className="text-xs text-[#64748B]">
                    Catat pendaftaran peserta yang diterima melalui WhatsApp atau telepon kantor.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setManualModalOpen(false)}
                  className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F4F7FB]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <form onSubmit={handleManualSubmit} noValidate className="space-y-4 p-6">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">
                    Program Pelatihan<span className="text-[#DC2626]">*</span>
                  </label>
                  <select
                    value={manualForm.trainingTitle}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, trainingTitle: e.target.value }))
                    }
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#1E293B] focus:border-[#15549A] focus:outline-none"
                  >
                    {trainings.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.shortTitle} ({t.certification})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      Nama Pemohon / PIC<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={manualForm.applicantName}
                      onChange={(e) =>
                        setManualForm((prev) => ({ ...prev, applicantName: e.target.value }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                    />
                    {manualErrors.applicantName && (
                      <p className="mt-1 text-xs text-[#DC2626]">{manualErrors.applicantName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      Nama Perusahaan<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={manualForm.companyName}
                      onChange={(e) =>
                        setManualForm((prev) => ({ ...prev, companyName: e.target.value }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                    />
                    {manualErrors.companyName && (
                      <p className="mt-1 text-xs text-[#DC2626]">{manualErrors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      Email<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="email"
                      value={manualForm.email}
                      onChange={(e) =>
                        setManualForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                    />
                    {manualErrors.email && (
                      <p className="mt-1 text-xs text-[#DC2626]">{manualErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      No. HP / WhatsApp<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="tel"
                      value={manualForm.phone}
                      onChange={(e) =>
                        setManualForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                    />
                    {manualErrors.phone && (
                      <p className="mt-1 text-xs text-[#DC2626]">{manualErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      Jumlah Peserta<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={manualForm.participants}
                      onChange={(e) =>
                        setManualForm((prev) => ({ ...prev, participants: e.target.value }))
                      }
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#E2E8F0] px-3.5 text-sm focus:border-[#15549A] focus:outline-none"
                    />
                    {manualErrors.participants && (
                      <p className="mt-1 text-xs text-[#DC2626]">{manualErrors.participants}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B]">
                      Metode &amp; Kota
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <select
                        value={manualForm.method}
                        onChange={(e) =>
                          setManualForm((prev) => ({ ...prev, method: e.target.value }))
                        }
                        className="h-11 rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm focus:border-[#15549A] focus:outline-none"
                      >
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                        <option value="In-House">In-House</option>
                      </select>
                      <input
                        type="text"
                        value={manualForm.cityLocation}
                        onChange={(e) =>
                          setManualForm((prev) => ({ ...prev, cityLocation: e.target.value }))
                        }
                        placeholder="Kota"
                        className="h-11 w-full rounded-xl border border-[#E2E8F0] px-3 text-sm focus:border-[#15549A] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B]">Catatan</label>
                  <textarea
                    rows={3}
                    value={manualForm.notes}
                    onChange={(e) =>
                      setManualForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm focus:border-[#15549A] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    onClick={() => setManualModalOpen(false)}
                    className="rounded-full border border-[#E2E8F0] px-5 py-2.5 text-sm font-semibold text-[#1E293B] hover:bg-[#F4F7FB]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingManual}
                    className="rounded-full bg-[#15549A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1D63B8] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSavingManual ? 'Menyimpan...' : 'Simpan Pendaftaran'}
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
