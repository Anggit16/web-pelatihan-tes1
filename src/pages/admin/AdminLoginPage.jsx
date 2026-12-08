import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/validation';

export default function AdminLoginPage() {
  const { isAuthenticated, login } = useAdminAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTarget = location.state?.from?.pathname || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirectTarget, { replace: true });
    }
  }, [isAuthenticated, navigate, redirectTarget]);

  const handleFillDemo = () => {
    setEmail('admin@freshconsultant.co.id');
    setPassword('FreshK3#2026');
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!isValidEmail(email)) {
      nextErrors.email = 'Masukkan alamat email admin yang valid.';
    }
    if (password.trim().length < 6) {
      nextErrors.password = 'Kata sandi wajib diisi minimal 6 karakter.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast({
        type: 'error',
        title: 'Data Login Tidak Valid',
        message: 'Periksa kembali email dan kata sandi yang Anda masukkan.',
      });
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const result = login({ email, password, remember });
      setIsSubmitting(false);

      if (!result.ok) {
        setErrors({ form: result.message });
        showToast({
          type: 'error',
          title: 'Login Gagal',
          message: result.message,
        });
        return;
      }

      showToast({
        type: 'success',
        title: 'Login Berhasil',
        message: `Selamat datang di Portal Admin, ${result.user.name}.`,
      });
      navigate(redirectTarget, { replace: true });
    }, 350);
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#F4F7FB] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#15549A] transition-colors duration-200 hover:text-[#1D63B8]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            <span>Kembali ke Website Publik</span>
          </Link>
          <span className="text-xs font-medium text-[#64748B]">
            PT Fresh Galang Mandiri
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Panel Kiri: Deep Navy */}
            <div className="flex flex-col justify-between bg-[#06142E] p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <BrandLogo variant="light" />

                <span className="mt-7 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#60A5FA]" strokeWidth={1.75} />
                  Portal Administrasi Internal
                </span>

                <h1 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Masuk ke Panel Admin Fresh Consultant
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Kelola katalog program pelatihan K3, jadwal sertifikasi KEMNAKER RI &amp; BNSP,
                  serta verifikasi pendaftaran peserta dan pengajuan In-House Training.
                </p>
              </div>

              <div className="mt-8 hidden overflow-hidden rounded-xl border border-white/15 lg:block">
                <img
                  src="/images/wizard-panel.jpg"
                  alt="Koordinator K3 PT Fresh Galang Mandiri"
                  className="h-48 w-full object-cover"
                />
                <div className="bg-[#081733] px-4 py-3 text-xs leading-relaxed text-slate-300">
                  Akses terbatas untuk tim administrasi dan koordinator pembinaan K3 resmi.
                </div>
              </div>
            </div>

            {/* Panel Kanan: Form Login */}
            <div className="p-7 sm:p-9 lg:col-span-7 lg:p-11">
              <div>
                <h2 className="text-2xl font-bold text-[#1E293B]">Login Administrator</h2>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Masukkan kredensial akun administrator Anda untuk melanjutkan.
                </p>
              </div>

              {/* Demo Credentials Box */}
              <div className="mt-6 flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F4F7FB] p-4 sm:flex-row sm:items-center">
                <div className="text-xs text-[#1E293B]">
                  <p className="font-bold text-[#15549A]">Akun Demo Administrator</p>
                  <p className="mt-1 text-[#64748B]">
                    Email: <span className="font-semibold text-[#1E293B]">admin@freshconsultant.co.id</span>
                  </p>
                  <p className="text-[#64748B]">
                    Sandi: <span className="font-semibold text-[#1E293B]">FreshK3#2026</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#15549A] bg-white px-4 py-2 text-xs font-semibold text-[#15549A] transition-colors duration-200 hover:bg-[#15549A] hover:text-white"
                >
                  <KeyRound className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Isi Otomatis</span>
                </button>
              </div>

              {errors.form && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/5 px-4 py-3 text-xs font-medium text-[#B91C1C]"
                >
                  {errors.form}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="adminEmail" className="block text-sm font-semibold text-[#1E293B]">
                    Email Admin<span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      strokeWidth={1.75}
                    />
                    <input
                      id="adminEmail"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email || errors.form) setErrors({});
                      }}
                      placeholder="admin@freshconsultant.co.id"
                      className={`h-12 w-full rounded-xl border pl-11 pr-4 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.email
                          ? 'border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#DC2626]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="adminPassword"
                    className="block text-sm font-semibold text-[#1E293B]"
                  >
                    Kata Sandi<span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative mt-2">
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                      strokeWidth={1.75}
                    />
                    <input
                      id="adminPassword"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password || errors.form) setErrors({});
                      }}
                      placeholder="Masukkan kata sandi"
                      className={`h-12 w-full rounded-xl border pl-11 pr-11 text-sm text-[#1E293B] placeholder-[#64748B] focus:outline-none ${
                        errors.password
                          ? 'border-[#DC2626]'
                          : 'border-[#E2E8F0] focus:border-[#15549A]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#64748B] hover:bg-[#F4F7FB] hover:text-[#1E293B]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                      ) : (
                        <Eye className="h-4 w-4" strokeWidth={1.75} />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-[#DC2626]">{errors.password}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1E293B]">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 rounded border-[#E2E8F0] text-[#15549A] focus:ring-[#15549A]"
                    />
                    <span>Ingat sesi saya</span>
                  </label>

                  <span className="text-xs text-[#64748B]">
                    Bantuan IT: (0274) 422-1986
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-12 w-full items-center justify-center rounded-full bg-[#15549A] px-6 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D63B8] disabled:opacity-60"
                >
                  {isSubmitting ? 'Memverifikasi Akses...' : 'Masuk ke Dashboard'}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
