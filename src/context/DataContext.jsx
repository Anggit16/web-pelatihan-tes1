import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { trainingsData } from '../data/trainings';
import { articlesData } from '../data/articles';
import { activitiesData } from '../data/activities';
import { apiRequest } from '../lib/api';
import { useAdminAuth } from './AdminAuthContext';

const TRAININGS_KEY = 'fc_trainings_v1';
const ARTICLES_KEY = 'fc_articles_v1';
const ACTIVITIES_KEY = 'fc_activities_v1';

const legacyRegistrationsKey = 'fc_registrations_v1';

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { isAuthenticated } = useAdminAuth();
  const [trainings, setTrainings] = useState(() => loadStorage(TRAININGS_KEY, trainingsData));
  const [registrations, setRegistrations] = useState([]);
  const [registrationsLoading, setRegistrationsLoading] = useState(false);
  const [articles, setArticles] = useState(() => loadStorage(ARTICLES_KEY, articlesData));
  const [activities, setActivities] = useState(() => loadStorage(ACTIVITIES_KEY, activitiesData));
  const trainingApiConnected = React.useRef(false);
  const trainingApiCheck = React.useRef(null);

  useEffect(() => {
    try {
      localStorage.removeItem(legacyRegistrationsKey);
    } catch {
      // Abaikan jika penyimpanan browser tidak tersedia.
    }
  }, []);

  useEffect(() => {
    let active = true;

    trainingApiCheck.current = apiRequest('/trainings')
      .then((response) => {
        trainingApiConnected.current = true;
        if (active && Array.isArray(response.data)) setTrainings(response.data);
      })
      .catch((error) => {
        if (error.status) trainingApiConnected.current = true;
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(TRAININGS_KEY, JSON.stringify(trainings));
    } catch {
      // Abaikan
    }
  }, [trainings]);

  useEffect(() => {
    const syncTrainingsFromOtherTab = (event) => {
      if (event.key !== TRAININGS_KEY) return;
      if (event.newValue === null) {
        setTrainings(trainingsData);
        return;
      }

      try {
        const nextTrainings = JSON.parse(event.newValue);
        if (Array.isArray(nextTrainings)) setTrainings(nextTrainings);
      } catch {
        // Abaikan nilai penyimpanan yang tidak valid.
      }
    };

    window.addEventListener('storage', syncTrainingsFromOtherTab);
    return () => window.removeEventListener('storage', syncTrainingsFromOtherTab);
  }, []);

  useEffect(() => {
    let active = true;
    if (!isAuthenticated) {
      setRegistrations([]);
      setRegistrationsLoading(false);
      return () => {
        active = false;
      };
    }

    setRegistrationsLoading(true);
    apiRequest('/admin/registrations')
      .then((response) => {
        if (active && Array.isArray(response.data)) setRegistrations(response.data);
      })
      .catch(() => {
        if (active) setRegistrations([]);
      })
      .finally(() => {
        if (active) setRegistrationsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAuthenticated]);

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
  const addTraining = useCallback(async (newTraining) => {
    await trainingApiCheck.current;
    if (trainingApiConnected.current) {
      const response = await apiRequest('/trainings', { method: 'POST', body: newTraining });
      setTrainings((prev) => [response.data, ...prev.filter((item) => item.id !== response.data.id)]);
      return response.data;
    }

    setTrainings((prev) => [newTraining, ...prev]);
    return newTraining;
  }, []);

  const updateTraining = useCallback(async (id, updatedFields) => {
    await trainingApiCheck.current;
    let savedTraining = { id, ...updatedFields };
    if (trainingApiConnected.current) {
      const response = await apiRequest(`/trainings/${encodeURIComponent(id)}`, {
        method: 'PUT',
        body: updatedFields,
      });
      savedTraining = response.data;
    }

    setTrainings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...savedTraining } : item))
    );
    return savedTraining;
  }, []);

  const deleteTraining = useCallback(async (id) => {
    await trainingApiCheck.current;
    if (trainingApiConnected.current) {
      await apiRequest(`/trainings/${encodeURIComponent(id)}`, { method: 'DELETE' });
    }
    setTrainings((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // === Pendaftaran Masuk ===
  const addRegistration = useCallback(async (payload) => {
    const isManual = payload.source === 'Input Admin';
    const response = await apiRequest(isManual ? '/admin/registrations' : '/registrations', {
      method: 'POST',
      body: payload,
    });
    setRegistrations((prev) => [response.data, ...prev]);
    return response.data;
  }, []);

  const updateRegistrationStatus = useCallback(async (id, status) => {
    const response = await apiRequest(`/admin/registrations/${encodeURIComponent(id)}/status`, {
      method: 'PUT',
      body: { status },
    });
    setRegistrations((prev) =>
      prev.map((item) => (item.id === id ? response.data : item))
    );
    return response;
  }, []);

  const deleteRegistration = useCallback(async (id) => {
    await apiRequest(`/admin/registrations/${encodeURIComponent(id)}`, { method: 'DELETE' });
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
        registrationsLoading,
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
