import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Inbox,
  Plus,
  Users,
  XCircle,
} from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAppData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';

export default function AdminDashboardPage() {
  const { trainings, registrations, registrationsLoading, updateRegistrationStatus } = useAppData();
  const { showToast } = useToast();

  const pendingCount = registrations.filter((r) => r.status === 'Menunggu').length;
  const acceptedList = registrations.filter((r) => r.status === 'Diterima');
  const totalConfirmedParticipants = acceptedList.reduce(
    (sum, item) => sum + (Number(item.participants) || 0),
    0
  );

  const kpiCards = [
    {
      label: 'Total Program Pelatihan',
      value: trainings.length,
      sub: `${trainings.filter((t) => t.type === 'sertifikasi').length} Sertifikasi • ${
        trainings.filter((t) => t.type === 'non-sertifikasi').length
      } Non-Sertifikasi`,
      icon: GraduationCap,
      accent: 'bg-[#15549A]/10 text-[#15549A]',
    },
    {
      label: 'Pendaftaran Menunggu',
      value: pendingCount,
      sub: 'Perlu verifikasi & konfirmasi admin',
      icon: Clock,
      accent: 'bg-[#1D63B8]/10 text-[#1D63B8]',
    },
    {
      label: 'Pendaftaran Diterima',
      value: acceptedList.length,
      sub: 'Pengajuan publik & in-house disetujui',
      icon: Inbox,
      accent: 'bg-[#16A34A]/10 text-[#16A34A]',
    },
    {
      label: 'Peserta Terkonfirmasi',
      value: totalConfirmedParticipants,
      sub: 'Akumulasi peserta dari status diterima',
      icon: Users,
      accent: 'bg-[#06142E]/10 text-[#06142E]',
    },
  ];

  const handleQuickStatus = async (item, status) => {
    try {
      const response = await updateRegistrationStatus(item.id, status);
      showToast({
        type: response.email_sent === false ? 'error' : status === 'Diterima' ? 'success' : 'error',
        title: response.email_sent === false ? 'Status Tersimpan, Email Gagal' : `Pendaftaran ${status}`,
        message: response.email_message || `Pengajuan ${item.id} (${item.companyName}) ditandai sebagai ${status}.`,
      });
    } catch (error) {
      showToast({ type: 'error', title: 'Status Belum Tersimpan', message: error.message });
    }
  };

  return (
    <AdminLayout
      title="Ringkasan Dashboard"
      subtitle="Pantau pendaftaran masuk dan kelola data program pelatihan Fresh Consultant"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-card"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    {card.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold text-[#1E293B]">{card.value}</p>
                </div>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </div>
              <p className="mt-3 text-xs text-[#64748B]">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Pendaftaran Masuk Terbaru & Quick Actions */}
      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card xl:col-span-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold text-[#1E293B]">Pendaftaran Masuk Terbaru</h2>
              <p className="text-xs text-[#64748B]">
                Tinjau pengajuan peserta publik maupun permintaan In-House Training.
              </p>
            </div>
            <Link
              to="/admin/pendaftaran"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15549A] hover:text-[#1D63B8]"
            >
              <span>Kelola Semua Pendaftaran</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-[#E2E8F0]">
            <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
              <thead className="bg-[#06142E] text-white">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                    Pemohon &amp; Perusahaan
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                    Program
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                    Peserta
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider">
                    Aksi Cepat
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] bg-white">
                {registrationsLoading ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-sm text-[#64748B]">Memuat data pendaftaran...</td></tr>
                ) : registrations.slice(0, 5).map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F4F7FB]/70' : ''}>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#1E293B]">{item.applicantName}</p>
                      <p className="text-xs text-[#64748B]">{item.companyName}</p>
                    </td>
                    <td className="max-w-xs px-4 py-3.5">
                      <p className="line-clamp-1 font-medium text-[#1E293B]">
                        {item.trainingTitle}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {item.method} &bull; {item.source}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs font-semibold text-[#1E293B]">
                      {item.participants} Orang
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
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
                    <td className="whitespace-nowrap px-4 py-3.5 text-right">
                      {item.status === 'Menunggu' ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleQuickStatus(item, 'Diterima')}
                            title="Terima pendaftaran"
                            className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-3 py-1 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#15803D]"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Terima</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickStatus(item, 'Ditolak')}
                            title="Tolak pendaftaran"
                            className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#64748B] transition-colors duration-200 hover:border-[#DC2626] hover:text-[#DC2626]"
                          >
                            <XCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
                            <span>Tolak</span>
                          </button>
                        </div>
                      ) : (
                        <Link
                          to="/admin/pendaftaran"
                          className="text-xs font-semibold text-[#15549A] hover:underline"
                        >
                          Lihat Detail
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel Kanan: Aksi Cepat & Program Terbaru */}
        <div className="space-y-6 xl:col-span-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card">
            <h2 className="text-lg font-bold text-[#1E293B]">Aksi Pengelolaan Data</h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Pintasan cepat untuk menambah data katalog pelatihan atau mencatat pendaftaran.
            </p>

            <div className="mt-4 space-y-2.5">
              <Link
                to="/admin/pelatihan?action=create"
                className="flex items-center justify-between rounded-xl bg-[#15549A] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
              >
                <span>Tambah Program Pelatihan Baru</span>
                <Plus className="h-4 w-4" strokeWidth={2} />
              </Link>

              <Link
                to="/admin/pendaftaran"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-4 py-3 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
              >
                <span>Verifikasi Pendaftaran ({pendingCount})</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>

              <Link
                to="/admin/artikel"
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] px-4 py-3 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
              >
                <span>Kelola Artikel &amp; Regulasi</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1E293B]">Program Pelatihan Aktif</h2>
              <Link
                to="/admin/pelatihan"
                className="text-xs font-semibold text-[#15549A] hover:underline"
              >
                Semua ({trainings.length})
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {trainings.slice(0, 4).map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] p-2.5"
                >
                  <img
                    src={t.image}
                    alt={t.shortTitle}
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#1E293B]">{t.shortTitle}</p>
                    <p className="mt-0.5 text-[11px] text-[#64748B]">
                      {t.certification} &bull; {t.method} &bull; {t.dateRange}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
