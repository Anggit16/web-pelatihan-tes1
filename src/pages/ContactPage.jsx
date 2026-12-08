import React, { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { companyInfo } from '../data/company';
import { useToast } from '../context/ToastContext';
import { isValidEmail, isValidPhone } from '../utils/validation';

export default function ContactPage() {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Konsultasi Pelatihan Sertifikasi K3',
    message: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (formData.name.trim().length < 3) {
      newErrors.name = 'Nama lengkap wajib diisi (minimal 3 karakter).';
    }
    if (!isValidEmail(formData.email)) {
      newErrors.email = 'Format email tidak valid.';
    }
    if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Nomor telepon/WhatsApp minimal 10 digit angka.';
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Pesan konsultasi minimal 10 karakter.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      showToast({
        type: 'error',
        title: 'Formulir Belum Valid',
        message: 'Lengkapi kolom wajib yang bertanda merah sebelum mengirim pesan.',
      });
      return;
    }

    showToast({
      type: 'success',
      title: 'Pesan Terkirim',
      message: `Terima kasih ${formData.name}. Tim Fresh Consultant akan segera menindaklanjuti pesan Anda.`,
    });
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      subject: 'Konsultasi Pelatihan Sertifikasi K3',
      message: '',
    });
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#06142E] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200">
            Hubungi Kami
          </span>
          <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Kontak &amp; Konsultasi Pelatihan K3
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Tim layanan pelanggan dan konsultan kami siap membantu kebutuhan informasi jadwal,
            penawaran In-House Training, serta verifikasi sertifikasi perusahaan Anda.
          </p>
        </div>
      </section>

      {/* Contact Info Cards + Form */}
      <section className="bg-[#F4F7FB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Informasi Kantor & Peta */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8">
                <h2 className="text-xl font-bold text-[#1E293B]">
                  Kantor Pusat {companyInfo.brandName}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#15549A]">
                  {companyInfo.legalName}
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#15549A] text-white">
                      <MapPin className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Alamat Kantor
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#1E293B]">
                        {companyInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#15549A] text-white">
                      <Phone className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Telepon
                      </p>
                      <a
                        href={companyInfo.phoneHref}
                        className="mt-1 block text-sm font-semibold text-[#1E293B] hover:text-[#15549A]"
                      >
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#15549A] text-white">
                      <Mail className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Email Resmi
                      </p>
                      <a
                        href={companyInfo.emailHref}
                        className="mt-1 block text-sm font-semibold text-[#1E293B] hover:text-[#15549A]"
                      >
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F7FB] text-[#15549A]">
                      <Clock className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Jam Operasional
                      </p>
                      <p className="mt-1 text-sm text-[#1E293B]">{companyInfo.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Peta Lokasi Yogyakarta */}
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-card">
                <iframe
                  title="Lokasi Kantor PT Fresh Galang Mandiri Yogyakarta"
                  src={companyInfo.mapEmbedUrl}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form Pesan / Konsultasi */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-card sm:p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-[#1E293B]">
                  Kirim Pesan atau Permintaan Penawaran
                </h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Silakan isi formulir di bawah ini. Konsultan kami akan membalas pertanyaan Anda
                  pada hari kerja.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-[#1E293B]">
                        Nama Lengkap<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Nama lengkap Anda"
                        className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                          errors.name
                            ? 'border-[#DC2626]'
                            : 'border-[#E2E8F0] focus:border-[#15549A]'
                        }`}
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-[#DC2626]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-semibold text-[#1E293B]">
                        Perusahaan / Instansi
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Opsional"
                        className="mt-2 h-12 w-full rounded-xl border border-[#E2E8F0] px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:border-[#15549A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#1E293B]">
                        Email<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="email@perusahaan.co.id"
                        className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                          errors.email
                            ? 'border-[#DC2626]'
                            : 'border-[#E2E8F0] focus:border-[#15549A]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#DC2626]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#1E293B]">
                        No. Telepon / WhatsApp<span className="text-[#DC2626]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="081234567890"
                        className={`mt-2 h-12 w-full rounded-xl border px-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                          errors.phone
                            ? 'border-[#DC2626]'
                            : 'border-[#E2E8F0] focus:border-[#15549A]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#DC2626]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-[#1E293B]">
                      Topik Konsultasi
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="mt-2 h-12 w-full rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#1E293B] focus:border-[#15549A] focus:outline-none"
                    >
                      <option value="Konsultasi Pelatihan Sertifikasi K3">
                        Konsultasi Pelatihan Sertifikasi K3
                      </option>
                      <option value="Permintaan In-House Training Perusahaan">
                        Permintaan In-House Training Perusahaan
                      </option>
                      <option value="Informasi Jadwal & Biaya Pembinaan">
                        Informasi Jadwal &amp; Biaya Pembinaan
                      </option>
                      <option value="Verifikasi Sertifikat & Administrasi">
                        Verifikasi Sertifikat &amp; Administrasi
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#1E293B]">
                      Pesan<span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Jelaskan kebutuhan pelatihan, jumlah peserta, atau pertanyaan Anda..."
                      className={`mt-2 w-full rounded-xl border p-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.message
                          ? 'border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#DC2626]">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-[#15549A] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8]"
                    >
                      <Send className="h-4 w-4" strokeWidth={1.75} />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
