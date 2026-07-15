import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import ProtectedRoute from './ProtectedRoute';

// Layouts
const PublicLayout = lazy(() => import('../layouts/PublicLayout'));
const DashboardLayout = lazy(() => import('../layouts/DashboardLayout'));
const AuthLayout = lazy(() => import('../layouts/AuthLayout'));

// Core Pages
const Home = lazy(() => import('../pages/Home/Home'));
const Contact = lazy(() => import('../pages/Contact/Contact'));
const Services = lazy(() => import('../pages/Services/Services'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound'));

// Auth Pages
const Login = lazy(() => import('../pages/Login/Login'));
const AccessDenied = lazy(() => import('../pages/AccessDenied/AccessDenied'));

// Dashboard & Nested
const Dashboard = lazy(() => import('../pages/Dashboard/Dashboard'));
const Overview = lazy(() => import('../pages/Dashboard/Overview'));
const Analytics = lazy(() => import('../pages/Analytics/Analytics')); // Reusing existing Analytics as a dashboard child
const Users = lazy(() => import('../pages/Dashboard/Users'));
const Reports = lazy(() => import('../pages/Dashboard/Reports'));
const Settings = lazy(() => import('../pages/Settings/Settings'));

// Settings Nested
const GeneralSettings = lazy(() => import('../pages/Settings/SettingsTabs').then(m => ({ default: m.GeneralSettings })));
const AccountSettings = lazy(() => import('../pages/Settings/SettingsTabs').then(m => ({ default: m.AccountSettings })));
const ThemeSettings = lazy(() => import('../pages/Settings/SettingsTabs').then(m => ({ default: m.ThemeSettings })));
const PrivacySettings = lazy(() => import('../pages/Settings/SettingsTabs').then(m => ({ default: m.PrivacySettings })));
const NotificationSettings = lazy(() => import('../pages/Settings/SettingsTabs').then(m => ({ default: m.NotificationSettings })));

// Profile & Nested
const Profile = lazy(() => import('../pages/Profile/Profile'));
const Account = lazy(() => import('../pages/Profile/ProfileTabs').then(m => ({ default: m.Account })));
const Security = lazy(() => import('../pages/Profile/ProfileTabs').then(m => ({ default: m.Security })));
const Preferences = lazy(() => import('../pages/Profile/ProfileTabs').then(m => ({ default: m.Preferences })));
const Activity = lazy(() => import('../pages/Profile/ProfileTabs').then(m => ({ default: m.Activity })));

// About & Nested
const About = lazy(() => import('../pages/About/About'));
const Company = lazy(() => import('../pages/About/AboutTabs').then(m => ({ default: m.Company })));
const Team = lazy(() => import('../pages/About/AboutTabs').then(m => ({ default: m.Team })));
const AboutContact = lazy(() => import('../pages/About/AboutTabs').then(m => ({ default: m.AboutContact })));

// Help Page
const Help = lazy(() => import('../pages/Help/Help'));

// Admin Only
const Admin = lazy(() => import('../pages/Admin/Admin'));

// Dynamic Pages
const DynamicProfile = lazy(() => import('../pages/DynamicProfile/DynamicProfile'));
const DynamicService = lazy(() => import('../pages/DynamicService/DynamicService'));
const DynamicUser = lazy(() => import('../pages/DynamicUser/DynamicUser'));
const DynamicBlog = lazy(() => import('../pages/DynamicBlog/DynamicBlog'));
const DynamicProduct = lazy(() => import('../pages/DynamicProduct/DynamicProduct'));

const AppRoutes = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        {/* PUBLIC LAYOUT (Navbar, Footer) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:serviceId" element={<DynamicService />} />
          <Route path="products/:productId" element={<DynamicProduct />} />
          <Route path="blog/:blogId" element={<DynamicBlog />} />
          <Route path="contact" element={<Contact />} />
          <Route path="help" element={<Help />} />
          
          {/* Nested About */}
          <Route path="about" element={<About />}>
            <Route index element={<Navigate to="company" replace />} />
            <Route path="company" element={<Company />} />
            <Route path="team" element={<Team />} />
            <Route path="contact" element={<AboutContact />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* AUTH LAYOUT (Navbar, Minimal) */}
        <Route element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="403" element={<AccessDenied />} />
        </Route>

        {/* DASHBOARD LAYOUT (Navbar, Sidebar, Footer, Breadcrumbs) - ALL PROTECTED */}
        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          
          {/* Dashboard Nested */}
          <Route path="dashboard" element={<Dashboard />}>
            <Route index element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="users" element={<Users />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Navigate to="/settings" replace />} />
          </Route>

          {/* Profile Nested */}
          <Route path="profile" element={<Profile />}>
            <Route index element={<Navigate to="account" replace />} />
            <Route path="account" element={<Account />} />
            <Route path="security" element={<Security />} />
            <Route path="preferences" element={<Preferences />} />
            <Route path="activity" element={<Activity />} />
          </Route>
          
          {/* Profile Dynamic */}
          <Route path="profile/:id" element={<DynamicProfile />} />

          {/* Settings Nested */}
          <Route path="settings" element={<Settings />}>
            <Route index element={<Navigate to="general" replace />} />
            <Route path="general" element={<GeneralSettings />} />
            <Route path="account" element={<AccountSettings />} />
            <Route path="theme" element={<ThemeSettings />} />
            <Route path="privacy" element={<PrivacySettings />} />
            <Route path="notifications" element={<NotificationSettings />} />
          </Route>

          {/* Admin Only Route */}
          <Route path="admin" element={<ProtectedRoute allowedRoles={['Admin']}><Admin /></ProtectedRoute>} />
          <Route path="users/:userId" element={<ProtectedRoute allowedRoles={['Admin']}><DynamicUser /></ProtectedRoute>} />
          <Route path="analytics" element={<ProtectedRoute allowedRoles={['Admin']}><Analytics /></ProtectedRoute>} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
