import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Layers,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAppData } from '../context/DataContext';
import TrainingCard from '../components/TrainingCard';
import { useToast } from '../context/ToastContext';
import { isPositiveInteger, isValidEmail, isValidPhone } from '../utils/validation';

const sectionTabs = [
  { id: 'deskripsi', label: 'Deskripsi' },
  { id: 'kurikulum', label: 'Kurikulum' },
  { id: 'persyaratan', label: 'Persyaratan' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'metode', label: 'Metode Pelatihan' },
  { id: 'jadwal', label: 'Jadwal' },
];

export default function TrainingDetailPage() {
  const { slug } = useParams();
  const { trainings, addRegistration } = useAppData();
  const { showToast } = useToast();

  const training = useMemo(
    () => trainings.find((item) => item.slug === slug) || trainings[0],
    [trainings, slug]
  );
  const recommendations = useMemo(
    () => trainings.filter((item) => item.slug !== training.slug).slice(0, 3),
    [trainings, training.slug]
  );

  const [activeTab, setActiveTab] = useState('deskripsi');
  const [openModuleIdx, setOpenModuleIdx] = useState(0);

  // Form Sidebar State
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    participants: '1',
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset open module & notes when slug changes
  useEffect(() => {
    setOpenModuleIdx(0);
    setActiveTab('deskripsi');
    setErrors({});
  }, [training.slug]);

  // Smooth scroll spy for sticky tab bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 170;
      for (let i = sectionTabs.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionTabs[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(sectionTabs[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      const yOffset = -138;
      const y = target.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveTab(id);
    }
  };

  const handleSelectBatch = (schedule) => {
    setFormData((prev) => ({
      ...prev,
      notes: `Pilihan jadwal: ${schedule.batch} (${schedule.date} - ${schedule.location})`,
    }));
    const formEl = document.getElementById('form-pendaftaran');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    showToast({
      type: 'success',
      title: 'Jadwal Dipilih',
      message: `${schedule.batch} telah ditambahkan ke catatan pendaftaran Anda.`,
      duration: 3000,
    });
  };

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        return value.trim().length < 3 ? 'Nama lengkap wajib diisi (minimal 3 karakter).' : '';
      case 'companyName':
        return value.trim().length < 2 ? 'Nama perusahaan atau instansi wajib diisi.' : '';
      case 'email':
        return !isValidEmail(value) ? 'Masukkan alamat email yang valid (contoh: nama@perusahaan.co.id).' : '';
      case 'phone':
        return !isValidPhone(value) ? 'Nomor HP/WhatsApp minimal 10 digit angka yang valid.' : '';
      case 'participants':
        return !isPositiveInteger(value) ? 'Jumlah peserta harus berupa angka positif minimal 1.' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {
      fullName: validateField('fullName', formData.fullName),
      companyName: validateField('companyName', formData.companyName),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
      participants: validateField('participants', formData.participants),
    };

    const hasError = Object.values(newErrors).some(Boolean);
    setErrors(newErrors);

    if (hasError) {
      showToast({
        type: 'error',
        title: 'Validasi Formulir Gagal',
        message: 'Mohon periksa kembali field yang bertanda merah sebelum mengirim.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await addRegistration({
        source: 'Detail Pelatihan',
        trainingTitle: training.title,
        applicantName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        participants: Number(formData.participants),
        method: training.method,
        cityLocation: training.location,
        preferredDate: training.dateRange,
        notes: formData.notes.trim(),
      });
      showToast({
        type: 'success',
        title: 'Pendaftaran Terkirim',
        message: `Terima kasih ${formData.fullName}. Tim Fresh Consultant akan menghubungi Anda via WhatsApp/Email dalam 1x24 jam kerja.`,
      });
      setFormData({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        participants: '1',
        notes: '',
      });
      setErrors({});
    } catch (error) {
      showToast({ type: 'error', title: 'Pendaftaran Belum Tersimpan', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero Split 2-Kolom */}
      <section className="bg-[#F4F7FB] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#64748B]">
            <Link to="/" className="hover:text-[#15549A]">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            <Link to="/pelatihan" className="hover:text-[#15549A]">
              Pelatihan
            </Link>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span className="text-[#1E293B]">{training.shortTitle}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Kiri: Judul, Badge & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#15549A] px-3.5 py-1 text-xs font-semibold text-white">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {training.typeLabel} &bull; {training.certification}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-semibold text-[#1E293B]">
                  {training.category}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-bold leading-tight text-[#1E293B] sm:text-3xl lg:text-[38px]">
                {training.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                {training.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[#1E293B]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#15549A]" strokeWidth={1.75} />
                  <span className="font-medium">{training.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#15549A]" strokeWidth={1.75} />
                  <span className="font-medium">Kuota: {training.quota}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[#15549A]" strokeWidth={1.75} />
                  <span className="font-semibold text-[#15549A]">
                    Investasi: {training.price} / peserta
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('form-pendaftaran')}
                  className="inline-flex items-center justify-center rounded-full bg-[#15549A] px-7 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                >
                  Daftar Pelatihan Sekarang
                </button>
                <Link
                  to="/pendaftaran"
                  className="inline-flex items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                >
                  Ajukan In-House Training
                </Link>
              </div>
            </motion.div>

            {/* Kanan: Foto Profesional Rounded-2xl */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-card">
                <img
                  src={training.image}
                  alt={training.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Info Bar 3 Item & Sticky Tab Navigasi */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#15549A] shadow-sm">
                <Layers className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Metode Pelaksanaan</p>
                <p className="text-sm font-bold text-[#1E293B]">{training.method}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#15549A] shadow-sm">
                <Calendar className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Tanggal Terdekat</p>
                <p className="text-sm font-bold text-[#1E293B]">{training.dateRange}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#15549A] shadow-sm">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Lokasi Pelaksanaan</p>
                <p className="text-sm font-bold text-[#1E293B]">{training.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Horizontal Tabs */}
      <div className="sticky top-16 z-30 border-b border-[#E2E8F0] bg-white lg:top-[72px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="no-scrollbar flex items-center gap-6 overflow-x-auto">
            {sectionTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`relative shrink-0 border-b-2 py-4 text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'border-[#15549A] text-[#15549A]'
                      : 'border-transparent text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Layout 2-Kolom Asimetris */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Kolom Kiri (Konten Utama) */}
            <div className="space-y-12 lg:col-span-8">
              {/* Deskripsi */}
              <div id="deskripsi" className="scroll-mt-36">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Deskripsi Program
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-[#1E293B]">
                  {training.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Kurikulum — Accordion Modul */}
              <div id="kurikulum" className="scroll-mt-36 border-t border-[#E2E8F0] pt-10">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Modul yang Dipelajari
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Struktur materi disusun mengikuti standar kompetensi dan peraturan ketenagakerjaan yang berlaku.
                </p>

                <div className="mt-5 space-y-3">
                  {training.modules.map((mod, idx) => {
                    const isOpen = openModuleIdx === idx;
                    return (
                      <div
                        key={mod.title}
                        className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenModuleIdx(isOpen ? -1 : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-[#F4F7FB]"
                        >
                          <div>
                            <p className="text-sm font-bold text-[#1E293B] sm:text-base">
                              {mod.title}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-[#15549A]">
                              Durasi: {mod.duration}
                            </p>
                          </div>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#15549A]' : ''
                            }`}
                            strokeWidth={1.75}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden border-t border-[#E2E8F0] bg-[#F4F7FB]/60"
                            >
                              <ul className="space-y-2 px-5 py-4">
                                {mod.topics.map((topic) => (
                                  <li
                                    key={topic}
                                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                                  >
                                    <CheckCircle2
                                      className="mt-0.5 h-4 w-4 shrink-0 text-[#15549A]"
                                      strokeWidth={1.75}
                                    />
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Persyaratan Peserta */}
              <div id="persyaratan" className="scroll-mt-36 border-t border-[#E2E8F0] pt-10">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Persyaratan Peserta
                </h2>
                <ul className="mt-4 space-y-3">
                  {training.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB]/60 px-4 py-3 text-sm text-[#1E293B]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#15549A]"
                        strokeWidth={1.75}
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Fasilitas */}
              <div id="fasilitas" className="scroll-mt-36 border-t border-[#E2E8F0] pt-10">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Fasilitas yang Diperoleh
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {training.facilities.map((fac) => (
                    <div
                      key={fac}
                      className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-card"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#15549A]"
                        strokeWidth={1.75}
                      />
                      <span className="text-sm leading-relaxed text-[#1E293B]">{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Training Method */}
              <div id="metode" className="scroll-mt-36 border-t border-[#E2E8F0] pt-10">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Metode Pelatihan (Training Method)
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {training.trainingMethods.map((methodItem) => (
                    <div
                      key={methodItem.title}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-5"
                    >
                      <h3 className="text-sm font-bold text-[#15549A]">{methodItem.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {methodItem.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tabel Jadwal Pelatihan Tersedia */}
              <div id="jadwal" className="scroll-mt-36 border-t border-[#E2E8F0] pt-10">
                <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                  Jadwal Pelatihan Tersedia
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Pilih jadwal yang sesuai atau ajukan jadwal khusus untuk pelatihan in-house perusahaan Anda.
                </p>

                <div className="mt-5 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                  <table className="min-w-full divide-y divide-[#E2E8F0] text-left text-sm">
                    <thead className="bg-[#06142E] text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Batch
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Tanggal
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Lokasi
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Metode
                        </th>
                        <th scope="col" className="px-4 py-3.5 font-semibold">
                          Status
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                          Aksi
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] bg-white">
                      {training.schedules.map((sch, idx) => (
                        <tr
                          key={sch.batch}
                          className={idx % 2 === 1 ? 'bg-[#F4F7FB]/70' : 'bg-white'}
                        >
                          <td className="whitespace-nowrap px-4 py-3.5 font-semibold text-[#1E293B]">
                            {sch.batch}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-[#1E293B]">
                            {sch.date}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-[#64748B]">
                            {sch.location}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-[#64748B]">
                            {sch.method}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                sch.status === 'Tersedia'
                                  ? 'bg-[#16A34A]/10 text-[#15803D]'
                                  : 'bg-[#15549A]/10 text-[#15549A]'
                              }`}
                            >
                              {sch.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => handleSelectBatch(sch)}
                              className="rounded-full bg-[#15549A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                            >
                              Pilih Jadwal
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Kolom Kanan (Sticky Sidebar Form) */}
            <aside className="lg:col-span-4">
              <div
                id="form-pendaftaran"
                className="scroll-mt-24 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card lg:sticky lg:top-[132px]"
              >
                <div className="border-b border-[#E2E8F0] pb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                    Formulir Cepat
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#1E293B]">
                    Pendaftaran Peserta Pelatihan
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Lengkapi data diri atau perwakilan perusahaan untuk memperoleh penawaran resmi dan jadwal konfirmasi.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-[#1E293B]"
                    >
                      Nama Lengkap<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Contoh: Budi Hartono"
                      className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.fullName
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-semibold text-[#1E293B]"
                    >
                      Nama Perusahaan<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Contoh: PT Karya Konstruksi Mandiri"
                      className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.companyName
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#1E293B]"
                    >
                      Email<span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nama@perusahaan.co.id"
                      className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.email
                          ? 'border-[#DC2626] focus:border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-[#1E293B]"
                      >
                        No. HP/WhatsApp<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="081234567890"
                        className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                          errors.phone
                            ? 'border-[#DC2626] focus:border-[#DC2626]'
                            : 'border-[#E2E8F0] focus:border-[#15549A]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="participants"
                        className="block text-xs font-semibold text-[#1E293B]"
                      >
                        Jumlah Peserta<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="participants"
                        name="participants"
                        type="number"
                        min="1"
                        value={formData.participants}
                        onChange={handleChange}
                        className={`mt-1.5 h-11 w-full rounded-xl border px-3.5 text-sm text-[#1E293B] focus:outline-none ${
                          errors.participants
                            ? 'border-[#DC2626] focus:border-[#DC2626]'
                            : 'border-[#E2E8F0] focus:border-[#15549A]'
                        }`}
                      />
                      {errors.participants && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.participants}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold text-[#1E293B]"
                    >
                      Catatan
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Tuliskan pilihan batch, kebutuhan penawaran resmi, atau pertanyaan tambahan..."
                      className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] p-3 text-sm text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex h-12 w-full items-center justify-center rounded-full bg-[#15549A] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] disabled:opacity-60"
                  >
                    {isSubmitting ? 'Mengirim Pendaftaran...' : 'Daftar Pelatihan Sekarang'}
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section Rekomendasi */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#15549A]">
                Rekomendasi Program
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#1E293B] sm:text-3xl">
                Pelatihan yang Mungkin Anda Butuhkan
              </h2>
            </div>
            <Link
              to="/pelatihan"
              className="text-sm font-semibold text-[#15549A] hover:text-[#1D63B8]"
            >
              Lihat Semua Program &rarr;
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((item) => (
              <TrainingCard key={item.id} training={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
