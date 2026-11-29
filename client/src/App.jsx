import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import PropertyCatalogPage from './pages/PropertyCatalogPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import BuyPage from './pages/BuyPage';
import SellPage from './pages/SellPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FavouritesPage from './pages/FavouritesPage';
import AuthPage from './pages/AuthPage';
import SellPropertyFormPage from './pages/SellPropertyFormPage';
import AdminAuthPage from './pages/AdminAuthPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminPropertiesPage from './pages/AdminPropertiesPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminEnquiriesPage from './pages/AdminEnquiriesPage';
import AdminBookingsPage from './pages/AdminBookingsPage';
import AdminSellRequestsPage from './pages/AdminSellRequestsPage';
import AdminSettingsPage from './pages/AdminSettingsPage';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout() {
  const [preferences, setPreferences] = useState(() => ({
    themeMode: localStorage.getItem('adminThemeMode') || 'light',
    primaryColor: localStorage.getItem('adminPrimaryColor') || '#F2A91E',
  }));
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches || false
  );

  useEffect(() => {
    const updatePreferences = () => {
      setPreferences({
        themeMode: localStorage.getItem('adminThemeMode') || 'light',
        primaryColor: localStorage.getItem('adminPrimaryColor') || '#F2A91E',
      });
    };
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)');
    const updateSystemTheme = (event) => setSystemDark(event.matches);

    window.addEventListener('admin-preferences-change', updatePreferences);
    mediaQuery?.addEventListener?.('change', updateSystemTheme);
    return () => {
      window.removeEventListener('admin-preferences-change', updatePreferences);
      mediaQuery?.removeEventListener?.('change', updateSystemTheme);
    };
  }, []);

  const darkMode =
    preferences.themeMode === 'dark' ||
    (preferences.themeMode === 'auto' && systemDark);

  return (
    <div
      className={`admin-workspace${darkMode ? ' admin-theme-dark' : ''}`}
      style={{ '--admin-accent': preferences.primaryColor }}
    >
      <Outlet />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main website routes with Navbar & Footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<PropertyCatalogPage />} />
          <Route path="/property/:id" element={<PropertyDetailsPage />} />
          <Route path="/properties/residential" element={<PropertyCatalogPage category="residential" />} />
          <Route path="/properties/commercial" element={<PropertyCatalogPage category="commercial" />} />
          <Route path="/properties/apartments" element={<PropertyCatalogPage category="apartments" />} />
          <Route path="/properties/villas" element={<PropertyCatalogPage category="villas" />} />
          <Route path="/properties/independent-houses" element={<PropertyCatalogPage category="independent-houses" />} />
          <Route path="/properties/plots-land" element={<PropertyCatalogPage category="plots-land" />} />
          <Route path="/properties/office-spaces" element={<PropertyCatalogPage category="office-spaces" />} />
          <Route path="/properties/new-projects" element={<PropertyCatalogPage category="new-projects" />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
          <Route path="/login" element={<AuthPage initialMode="signin" />} />
          <Route path="/signup" element={<AuthPage initialMode="signup" />} />
          <Route path="/admin/add-property" element={<SellPropertyFormPage />} />
        </Route>

        {/* Admin auth & dashboard routes without Navbar & Footer */}
        <Route path="/admin/login" element={<AdminAuthPage initialMode="signin" />} />
        <Route path="/admin/signup" element={<AdminAuthPage initialMode="signup" />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/properties" element={<AdminPropertiesPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
          <Route path="/admin/enquiries" element={<AdminEnquiriesPage />} />
          <Route path="/admin/bookings" element={<AdminBookingsPage />} />
          <Route path="/admin/sell-requests" element={<AdminSellRequestsPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;