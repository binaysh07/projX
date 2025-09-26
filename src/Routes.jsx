import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import Authentication from './pages/authentication';
import AdminPanel from './pages/admin-panel';
import NotificationsCenter from './pages/notifications-center';
import TaskListing from './pages/task-listing';
import LandingPage from './pages/landing-page';
import ContributorDashboard from './pages/contributor-dashboard';
import Vision from './pages/vision';
import AboutUs from './pages/about-us';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
  <Route path="/" element={<LandingPage />} />
        <Route path="/authentication" element={<Authentication />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/notifications-center" element={<NotificationsCenter />} />
        <Route path="/task-listing" element={<TaskListing />} />
  <Route path="/landing-page" element={<LandingPage />} />
  <Route path="/contributor-dashboard" element={<ContributorDashboard />} />
  <Route path="/vision" element={<Vision />} />
  <Route path="/about-us" element={<AboutUs />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
