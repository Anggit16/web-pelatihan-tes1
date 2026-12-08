import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CatalogPage from './pages/CatalogPage';
import TrainingDetailPage from './pages/TrainingDetailPage';
import RegistrationWizardPage from './pages/RegistrationWizardPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminRegistrationsPage from './pages/admin/AdminRegistrationsPage';
import AdminTrainingsPage from './pages/admin/AdminTrainingsPage';
import AdminArticlesPage from './pages/admin/AdminArticlesPage';
import AdminActivitiesPage from './pages/admin/AdminActivitiesPage';

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AdminAuthProvider>
          <DataProvider>
            <ScrollToTop />
            <Routes>
              {/* Rute Admin */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminDashboardPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/pendaftaran"
                element={
                  <ProtectedAdminRoute>
                    <AdminRegistrationsPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/pelatihan"
                element={
                  <ProtectedAdminRoute>
                    <AdminTrainingsPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/artikel"
                element={
                  <ProtectedAdminRoute>
                    <AdminArticlesPage />
                  </ProtectedAdminRoute>
                }
              />
              <Route
                path="/admin/aktivitas"
                element={
                  <ProtectedAdminRoute>
                    <AdminActivitiesPage />
                  </ProtectedAdminRoute>
                }
              />

              {/* Rute Publik */}
              <Route
                path="/*"
                element={
                  <Layout>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/tentang-kami" element={<AboutPage />} />
                      <Route path="/pelatihan" element={<CatalogPage />} />
                      <Route path="/pelatihan/:slug" element={<TrainingDetailPage />} />
                      <Route path="/pendaftaran" element={<RegistrationWizardPage />} />
                      <Route path="/artikel" element={<ArticlesPage />} />
                      <Route path="/artikel/:slug" element={<ArticleDetailPage />} />
                      <Route path="/aktivitas" element={<ActivitiesPage />} />
                      <Route path="/kontak" element={<ContactPage />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Layout>
                }
              />
            </Routes>
          </DataProvider>
        </AdminAuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
