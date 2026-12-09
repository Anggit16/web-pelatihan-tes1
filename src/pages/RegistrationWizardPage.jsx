import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';
import { useAppData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { isPositiveInteger, isValidEmail, isValidPhone } from '../utils/validation';

const stepMeta = [
  { number: 1, title: 'Informasi Pelatihan' },
  { number: 2, title: 'Jadwal & Lokasi' },
  { number: 3, title: 'Data PIC & Konfirmasi' },
];

export default function RegistrationWizardPage() {
  const { trainings, addRegistration } = useAppData();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    trainingTitle: trainings[0]?.title || '',
    customTitle: '',
    participantCount: '5',
    companyName: '',
    method: 'In-House',
    estimatedDate: '',
    cityLocation: '',
    picName: '',
    picPosition: '',
    companyEmail: '',
    whatsappNumber: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = (targetStep) => {
    const stepErrors = {};

    if (targetStep === 1) {
      if (formData.trainingTitle === 'Lainnya' && formData.customTitle.trim().length < 4) {
        stepErrors.customTitle = 'Tuliskan judul pelatihan yang dibutuhkan (minimal 4 karakter).';
      } else if (!formData.trainingTitle) {
        stepErrors.trainingTitle = 'Judul pelatihan wajib dipilih.';
      }
      if (!isPositiveInteger(formData.participantCount)) {
        stepErrors.participantCount = 'Jumlah peserta harus angka positif minimal 1.';
      }
      if (formData.companyName.trim().length < 2) {
        stepErrors.companyName = 'Nama perusahaan atau instansi wajib diisi.';
      }
    }

    if (targetStep === 2) {
      if (!formData.estimatedDate) {
        stepErrors.estimatedDate = 'Estimasi tanggal pelaksanaan wajib diisi.';
      }
      if (formData.cityLocation.trim().length < 2) {
        stepErrors.cityLocation = 'Lokasi kota pelaksanaan wajib diisi.';
      }
    }

    if (targetStep === 3) {
      if (formData.picName.trim().length < 3) {
        stepErrors.picName = 'Nama lengkap PIC wajib diisi (minimal 3 karakter).';
      }
      if (!isValidEmail(formData.companyEmail)) {
        stepErrors.companyEmail = 'Masukkan format email perusahaan yang valid.';
      }
      if (!isValidPhone(formData.whatsappNumber)) {
        stepErrors.whatsappNumber = 'Nomor WhatsApp minimal 10 digit angka yang valid.';
      }
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(3, prev + 1));
    } else {
      showToast({
        type: 'error',
        title: 'Data Belum Lengkap',
        message: 'Lengkapi seluruh kolom wajib pada langkah ini sebelum melanjutkan.',
      });
    }
  };

  const handlePrev = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) {
      showToast({
        type: 'error',
        title: 'Validasi Data PIC Gagal',
        message: 'Periksa kembali nama PIC, email perusahaan, dan nomor WhatsApp Anda.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      await addRegistration({
        source: 'Wizard In-House',
        trainingTitle: resolvedTitle,
        applicantName: formData.picName.trim(),
        picPosition: formData.picPosition.trim(),
        companyName: formData.companyName.trim(),
        email: formData.companyEmail.trim(),
        phone: formData.whatsappNumber.trim(),
        participants: Number(formData.participantCount),
        method: formData.method,
        cityLocation: formData.cityLocation.trim(),
        preferredDate: formData.estimatedDate,
        notes: `Pengajuan melalui Wizard 3 Langkah (${formData.picPosition || 'PIC Perusahaan'})`,
      });

      setIsSubmitted(true);
      showToast({
        type: 'success',
        title: 'Pengajuan Pelatihan Terkirim',
        message: `Permintaan dari ${formData.companyName} telah tersimpan dan menunggu konfirmasi tim kami.`,
      });
    } catch (error) {
      showToast({ type: 'error', title: 'Pendaftaran Belum Tersimpan', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resolvedTitle =
    formData.trainingTitle === 'Lainnya' ? formData.customTitle : formData.trainingTitle;

  const progressPercentage = step === 1 ? 33 : step === 2 ? 66 : 100;

  return (
    <section className="bg-[#F4F7FB] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Panel Kiri: Deep Navy + Foto Pekerja Berhelm Putih */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#06142E] p-6 text-white sm:p-8 lg:col-span-5 lg:p-10">
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                  PT Fresh Galang Mandiri
                </span>

                <h1 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Pendaftaran Pelatihan
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Lengkapi data secara bertahap untuk pengajuan kelas publik maupun program In-House
                  Training perusahaan Anda.
                </p>

                {/* Step Indicators on Dark Panel */}
                <div className="mt-6 hidden space-y-3 lg:block">
                  {stepMeta.map((item) => {
                    const isDone = step > item.number || isSubmitted;
                    const isCurrent = step === item.number && !isSubmitted;
                    return (
                      <div
                        key={item.number}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-200 ${
                          isCurrent
                            ? 'border-[#1D63B8] bg-[#081733]'
                            : isDone
                            ? 'border-[#16A34A]/40 bg-[#081733]/60'
                            : 'border-white/10 bg-transparent opacity-60'
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isDone
                              ? 'bg-[#16A34A] text-white'
                              : isCurrent
                              ? 'bg-[#15549A] text-white'
                              : 'bg-white/15 text-slate-200'
                          }`}
                        >
                          {isDone ? <Check className="h-4 w-4" strokeWidth={2} /> : item.number}
                        </span>
                        <span className="text-sm font-semibold text-white">{item.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Foto Pekerja Berhelm Putih */}
              <div className="relative z-10 mt-6 hidden overflow-hidden rounded-xl border border-white/15 lg:block">
                <img
                  src="/images/wizard-panel.jpg"
                  alt="Koordinator K3 berhelm putih memeriksa jadwal pelatihan"
                  className="h-56 w-full object-cover"
                />
                <div className="bg-[#081733] px-4 py-3 text-xs text-slate-300">
                  Tim konsultan kami siap menyusun proposal dan silabus pelatihan sesuai kebutuhan
                  operasional industri Anda.
                </div>
              </div>
            </div>

            {/* Panel Kanan: Area Form Putih Bersih */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="py-6 text-left"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A]/10 text-[#16A34A]">
                    <ClipboardCheck className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-[#1E293B]">
                    Pengajuan Kebutuhan Pelatihan Terkirim
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    Terima kasih, <strong>{formData.picName}</strong> ({formData.companyName}).
                    Pengajuan pelatihan Anda telah tersimpan dan menunggu konfirmasi tim kami. Pemberitahuan status akan dikirim ke{' '}
                    <span className="font-semibold text-[#1E293B]">{formData.companyEmail}</span>{' '}
                    atau menghubungi nomor WhatsApp{' '}
                    <span className="font-semibold text-[#1E293B]">{formData.whatsappNumber}</span>.
                  </p>

                  <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-5 text-sm">
                    <h3 className="font-bold text-[#1E293B]">Ringkasan Pengajuan</h3>
                    <dl className="mt-3 space-y-2 text-[#64748B]">
                      <div className="flex justify-between gap-4">
                        <dt>Program:</dt>
                        <dd className="text-right font-semibold text-[#1E293B]">{resolvedTitle}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Jumlah Peserta:</dt>
                        <dd className="font-semibold text-[#1E293B]">
                          {formData.participantCount} Orang
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Metode &amp; Lokasi:</dt>
                        <dd className="font-semibold text-[#1E293B]">
                          {formData.method} &bull; {formData.cityLocation}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Estimasi Tanggal:</dt>
                        <dd className="font-semibold text-[#1E293B]">{formData.estimatedDate}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setStep(1);
                      }}
                      className="rounded-full bg-[#15549A] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                    >
                      Buat Pengajuan Baru
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-[#1E293B] sm:text-2xl">
                    Daftarkan kebutuhan pelatihan Anda
                  </h2>

                  {/* Progress Bar Horizontal Hijau-Biru */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#15549A]">
                        Langkah {step} dari 3 &mdash; {stepMeta[step - 1].title}
                      </span>
                      <span className="text-[#64748B]">{progressPercentage}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${progressPercentage}%` }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className={`h-full rounded-full ${
                          step === 3 ? 'bg-[#16A34A]' : 'bg-[#15549A]'
                        }`}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-7">
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step-1"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-5"
                        >
                          <div>
                            <label
                              htmlFor="trainingTitle"
                              className="block text-sm font-semibold text-[#1E293B]"
                            >
                              Judul Pelatihan<span className="text-[#DC2626]">*</span>
                            </label>
                            <select
                              id="trainingTitle"
                              name="trainingTitle"
                              value={formData.trainingTitle}
                              onChange={handleChange}
                              className="mt-2 h-12 w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#1E293B] focus:border-[#15549A] focus:outline-none"
                            >
                              {trainings.map((item) => (
                                <option key={item.id} value={item.title}>
                                  {item.shortTitle} ({item.certification})
                                </option>
                              ))}
                              <option value="Lainnya">
                                Lainnya (Tuliskan Kebutuhan Khusus Perusahaan)
                              </option>
                            </select>
                            {errors.trainingTitle && (
                              <p className="mt-1.5 text-xs text-[#DC2626]">
                                {errors.trainingTitle}
                              </p>
                            )}
                          </div>

                          {formData.trainingTitle === 'Lainnya' && (
                            <div>
                              <label
                                htmlFor="customTitle"
                                className="block text-sm font-semibold text-[#1E293B]"
                              >
                                Spesifikasi Judul Pelatihan<span className="text-[#DC2626]">*</span>
                              </label>
                              <input
                                id="customTitle"
                                name="customTitle"
                                type="text"
                                value={formData.customTitle}
                                onChange={handleChange}
                                placeholder="Contoh: Pelatihan K3 Laboratorium Kimia"
                                className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                  errors.customTitle
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0] focus:border-[#15549A]'
                                }`}
                              />
                              {errors.customTitle && (
                                <p className="mt-1.5 text-xs text-[#DC2626]">
                                  {errors.customTitle}
                                </p>
                              )}
                            </div>
                          )}

                          <div>
                            <label
                              htmlFor="participantCount"
                              className="block text-sm font-semibold text-[#1E293B]"
                            >
                              Jumlah Peserta<span className="text-[#DC2626]">*</span>
                            </label>
                            <input
                              id="participantCount"
                              name="participantCount"
                              type="number"
                              min="1"
                              value={formData.participantCount}
                              onChange={handleChange}
                              placeholder="Contoh: 15"
                              className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                errors.participantCount
                                  ? 'border-[#DC2626]'
                                  : 'border-[#E2E8F0] focus:border-[#15549A]'
                              }`}
                            />
                            {errors.participantCount && (
                              <p className="mt-1.5 text-xs text-[#DC2626]">
                                {errors.participantCount}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="companyName"
                              className="block text-sm font-semibold text-[#1E293B]"
                            >
                              Nama Perusahaan<span className="text-[#DC2626]">*</span>
                            </label>
                            <input
                              id="companyName"
                              name="companyName"
                              type="text"
                              value={formData.companyName}
                              onChange={handleChange}
                              placeholder="Contoh: PT Nusantara Konstruksi Utama"
                              className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                errors.companyName
                                  ? 'border-[#DC2626]'
                                  : 'border-[#E2E8F0] focus:border-[#15549A]'
                              }`}
                            />
                            {errors.companyName && (
                              <p className="mt-1.5 text-xs text-[#DC2626]">
                                {errors.companyName}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-5"
                        >
                          <div>
                            <span className="block text-sm font-semibold text-[#1E293B]">
                              Metode Pelatihan
                            </span>
                            <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                              {['In-House', 'Publik', 'Online'].map((option) => {
                                const isSelected = formData.method === option;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() =>
                                      setFormData((prev) => ({ ...prev, method: option }))
                                    }
                                    className={`flex h-12 items-center justify-center rounded-xl border text-sm font-semibold transition-colors duration-200 ${
                                      isSelected
                                        ? 'border-[#15549A] bg-[#EBF3FC] text-[#15549A]'
                                        : 'border-[#E2E8F0] bg-white text-[#1E293B] hover:border-[#15549A]/50'
                                    }`}
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="estimatedDate"
                              className="block text-sm font-semibold text-[#1E293B]"
                            >
                              Estimasi Tanggal Pelaksanaan<span className="text-[#DC2626]">*</span>
                            </label>
                            <input
                              id="estimatedDate"
                              name="estimatedDate"
                              type="date"
                              value={formData.estimatedDate}
                              onChange={handleChange}
                              className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] focus:outline-none ${
                                errors.estimatedDate
                                  ? 'border-[#DC2626]'
                                  : 'border-[#E2E8F0] focus:border-[#15549A]'
                              }`}
                            />
                            {errors.estimatedDate && (
                              <p className="mt-1.5 text-xs text-[#DC2626]">
                                {errors.estimatedDate}
                              </p>
                            )}
                          </div>

                          <div>
                            <label
                              htmlFor="cityLocation"
                              className="block text-sm font-semibold text-[#1E293B]"
                            >
                              Lokasi Kota<span className="text-[#DC2626]">*</span>
                            </label>
                            <input
                              id="cityLocation"
                              name="cityLocation"
                              type="text"
                              value={formData.cityLocation}
                              onChange={handleChange}
                              placeholder="Contoh: Yogyakarta / Jakarta / Surabaya / Daring"
                              className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                errors.cityLocation
                                  ? 'border-[#DC2626]'
                                  : 'border-[#E2E8F0] focus:border-[#15549A]'
                              }`}
                            />
                            {errors.cityLocation && (
                              <p className="mt-1.5 text-xs text-[#DC2626]">
                                {errors.cityLocation}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -16 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-5"
                        >
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="picName"
                                className="block text-sm font-semibold text-[#1E293B]"
                              >
                                Nama PIC<span className="text-[#DC2626]">*</span>
                              </label>
                              <input
                                id="picName"
                                name="picName"
                                type="text"
                                value={formData.picName}
                                onChange={handleChange}
                                placeholder="Nama lengkap penanggung jawab"
                                className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                  errors.picName
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0] focus:border-[#15549A]'
                                }`}
                              />
                              {errors.picName && (
                                <p className="mt-1.5 text-xs text-[#DC2626]">{errors.picName}</p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="picPosition"
                                className="block text-sm font-semibold text-[#1E293B]"
                              >
                                Jabatan
                              </label>
                              <input
                                id="picPosition"
                                name="picPosition"
                                type="text"
                                value={formData.picPosition}
                                onChange={handleChange}
                                placeholder="Contoh: HRD / HSE Supervisor"
                                className="mt-2 h-12 w-full rounded-xl border border-[#E2E8F0] px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="companyEmail"
                                className="block text-sm font-semibold text-[#1E293B]"
                              >
                                Email Perusahaan<span className="text-[#DC2626]">*</span>
                              </label>
                              <input
                                id="companyEmail"
                                name="companyEmail"
                                type="email"
                                value={formData.companyEmail}
                                onChange={handleChange}
                                placeholder="hrd@perusahaan.co.id"
                                className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                  errors.companyEmail
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0] focus:border-[#15549A]'
                                }`}
                              />
                              {errors.companyEmail && (
                                <p className="mt-1.5 text-xs text-[#DC2626]">
                                  {errors.companyEmail}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="whatsappNumber"
                                className="block text-sm font-semibold text-[#1E293B]"
                              >
                                Nomor WhatsApp<span className="text-[#DC2626]">*</span>
                              </label>
                              <input
                                id="whatsappNumber"
                                name="whatsappNumber"
                                type="tel"
                                value={formData.whatsappNumber}
                                onChange={handleChange}
                                placeholder="081234567890"
                                className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                                  errors.whatsappNumber
                                    ? 'border-[#DC2626]'
                                    : 'border-[#E2E8F0] focus:border-[#15549A]'
                                }`}
                              />
                              {errors.whatsappNumber && (
                                <p className="mt-1.5 text-xs text-[#DC2626]">
                                  {errors.whatsappNumber}
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Ringkasan Data */}
                          <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#15549A]">
                              Ringkasan Kebutuhan Pelatihan
                            </h3>
                            <dl className="mt-2.5 space-y-1.5 text-xs sm:text-sm">
                              <div className="flex justify-between gap-4">
                                <dt className="text-[#64748B]">Pelatihan:</dt>
                                <dd className="text-right font-semibold text-[#1E293B]">
                                  {resolvedTitle}
                                </dd>
                              </div>
                              <div className="flex justify-between gap-4">
                                <dt className="text-[#64748B]">Perusahaan &amp; Peserta:</dt>
                                <dd className="text-right font-semibold text-[#1E293B]">
                                  {formData.companyName} ({formData.participantCount} orang)
                                </dd>
                              </div>
                              <div className="flex justify-between gap-4">
                                <dt className="text-[#64748B]">Jadwal &amp; Lokasi:</dt>
                                <dd className="text-right font-semibold text-[#1E293B]">
                                  {formData.method} &bull; {formData.estimatedDate} &bull;{' '}
                                  {formData.cityLocation}
                                </dd>
                              </div>
                            </dl>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="mt-8 flex items-center justify-end gap-3 border-t border-[#E2E8F0] pt-6">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#15549A] hover:text-[#15549A]"
                        >
                          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                          <span>Kembali</span>
                        </button>
                      )}

                      {step < 3 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#15549A] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                        >
                          <span>Selanjutnya</span>
                          <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="inline-flex h-11 items-center justify-center rounded-full bg-[#15549A] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSubmitting ? 'Menyimpan...' : 'Kirim Pendaftaran'}
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
