import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { trainingsData } from '../data/trainings';
import { articlesData } from '../data/articles';
import { activitiesData } from '../data/activities';

const TRAININGS_KEY = 'fc_trainings_v1';
const REGISTRATIONS_KEY = 'fc_registrations_v1';
const ARTICLES_KEY = 'fc_articles_v1';
const ACTIVITIES_KEY = 'fc_activities_v1';

const initialRegistrations = [
  {
    id: 'REG-2026-001',
    source: 'Detail Pelatihan',
    trainingTitle:
      'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI',
    applicantName: 'Budi Hartono',
    companyName: 'PT Wijaya Karya Industri',
    email: 'budi.hartono@wikaindustri.co.id',
    phone: '081298765432',
    participants: 6,
    method: 'Offline',
    cityLocation: 'Yogyakarta',
    preferredDate: '2026-05-18',
    notes: 'Pilihan jadwal: Batch Mei 2026 (18 – 21 Mei 2026 - Training Center Yogyakarta)',
    status: 'Menunggu',
    createdAt: '07 Des 2026, 09:15 WIB',
  },
  {
    id: 'REG-2026-002',
    source: 'Wizard In-House',
    trainingTitle: 'Pembinaan Calon Ahli Keselamatan dan Kesehatan Kerja (AK3) Umum by KEMNAKER RI',
    applicantName: 'Ratna Sari Dewi',
    picPosition: 'HSE Coordinator',
    companyName: 'PT Semen Nusantara Tbk',
    email: 'ratna.dewi@semennusantara.co.id',
    phone: '081345678910',
    participants: 15,
    method: 'In-House',
    cityLocation: 'Cilacap, Jawa Tengah',
    preferredDate: '2026-06-08',
    notes: 'Pengajuan kelas In-House Training untuk tim departemen produksi dan maintenance.',
    status: 'Menunggu',
    createdAt: '07 Des 2026, 10:40 WIB',
  },
  {
    id: 'REG-2026-003',
    source: 'Detail Pelatihan',
    trainingTitle:
      'Pembinaan dan Sertifikasi Operator Forklift Kelas II (Kapasitas ≤ 15 Ton) by KEMNAKER RI',
    applicantName: 'Agung Prasetyo',
    companyName: 'PT Astra Otoparts Manufaktur',
    email: 'agung.p@astraotoparts.co.id',
    phone: '081567891234',
    participants: 4,
    method: 'Offline',
    cityLocation: 'Semarang',
    preferredDate: '2026-06-10',
    notes: 'Mohon dikirimkan invoice proforma dan daftar kelengkapan berkas SIO.',
    status: 'Diterima',
    createdAt: '06 Des 2026, 14:20 WIB',
  },
  {
    id: 'REG-2026-004',
    source: 'Wizard In-House',
    trainingTitle: 'Pembinaan dan Sertifikasi Petugas Peran Kebakaran Kelas D by KEMNAKER RI',
    applicantName: 'Dimas Nugraha',
    picPosition: 'HR & GA Manager',
    companyName: 'PT Pelabuhan Indonesia',
    email: 'dimas.n@pelindo-logistik.co.id',
    phone: '081788990011',
    participants: 20,
    method: 'In-House',
    cityLocation: 'Surabaya',
    preferredDate: '2026-07-14',
    notes: 'Simulasi APAR dilaksanakan di halaman area terminal logistik.',
    status: 'Diterima',
    createdAt: '05 Des 2026, 16:05 WIB',
  },
  {
    id: 'REG-2026-005',
    source: 'Kontak',
    trainingTitle: 'Workshop Penyusunan HIRADC dan JSA Praktis',
    applicantName: 'Hendra Wijaya',
    companyName: 'CV Mandiri Teknik',
    email: 'hendra@mandiriteknik.id',
    phone: '085211223344',
    participants: 2,
    method: 'Online',
    cityLocation: 'Daring Nasional',
    preferredDate: '2026-05-22',
    notes: 'Jadwal bentrok dengan audit internal klien, minta penjadwalan ulang bulan depan.',
    status: 'Ditolak',
    createdAt: '04 Des 2026, 11:30 WIB',
  },
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [trainings, setTrainings] = useState(() => loadStorage(TRAININGS_KEY, trainingsData));
  const [registrations, setRegistrations] = useState(() =>
    loadStorage(REGISTRATIONS_KEY, initialRegistrations)
  );
  const [articles, setArticles] = useState(() => loadStorage(ARTICLES_KEY, articlesData));
  const [activities, setActivities] = useState(() => loadStorage(ACTIVITIES_KEY, activitiesData));

  useEffect(() => {
    try {
      localStorage.setItem(TRAININGS_KEY, JSON.stringify(trainings));
    } catch {
      // Abaikan
    }
  }, [trainings]);

  useEffect(() => {
    try {
      localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
    } catch {
      // Abaikan
    }
  }, [registrations]);

  useEffect(() => {
    try {
      localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
    } catch {
      // Abaikan
    }
  }, [articles]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(activities));
    } catch {
      // Abaikan
    }
  }, [activities]);

  // === Pelatihan CRUD ===
  const addTraining = useCallback((newTraining) => {
    setTrainings((prev) => [newTraining, ...prev]);
  }, []);

  const updateTraining = useCallback((id, updatedFields) => {
    setTrainings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
    );
  }, []);

  const deleteTraining = useCallback((id) => {
    setTrainings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // === Pendaftaran Masuk ===
  const addRegistration = useCallback((payload) => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const formattedTime = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newItem = {
      id: `REG-2026-${String(Math.floor(100 + Math.random() * 900))}`,
      status: 'Menunggu',
      createdAt: `${formattedDate}, ${formattedTime} WIB`,
      ...payload,
    };

    setRegistrations((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const updateRegistrationStatus = useCallback((id, status) => {
    setRegistrations((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }, []);

  const deleteRegistration = useCallback((id) => {
    setRegistrations((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // === Artikel & Aktivitas ===
  const addArticle = useCallback((article) => {
    setArticles((prev) => [article, ...prev]);
  }, []);

  const deleteArticle = useCallback((id) => {
    setArticles((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addActivity = useCallback((activity) => {
    setActivities((prev) => [activity, ...prev]);
  }, []);

  const deleteActivity = useCallback((id) => {
    setActivities((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return (
    <DataContext.Provider
      value={{
        trainings,
        addTraining,
        updateTraining,
        deleteTraining,
        registrations,
        addRegistration,
        updateRegistrationStatus,
        deleteRegistration,
        articles,
        addArticle,
        deleteArticle,
        activities,
        addActivity,
        deleteActivity,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within a DataProvider');
  }
  return ctx;
}
