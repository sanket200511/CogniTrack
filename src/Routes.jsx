import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundry";
import NotFound from "pages/NotFound";
import ReportsAndAnalytics from './pages/reports-and-analytics';
import Dashboard from './pages/dashboard';
import LiveAttendanceCapture from './pages/live-attendance-capture';
import SessionManagement from './pages/session-management';
import PhotoManagement from './pages/photo-management';
import AttendanceRecords from './pages/attendance-records';
import Login from "./pages/Login"; 
import Settings from "./pages/Settings"; 
import { useAuth } from "./contexts/AuthContext";
import Icon from "components/AppIcon"; // Explicitly importing Icon

// New PrivateRoute component to enforce authentication
const PrivateRoute = ({ element: Element, ...rest }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    // Optional: Render a loading spinner here
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Icon name="Loader" size={48} className="animate-spin text-primary" />
      </div>
    );
  }
  
  return isAuthenticated ? <Element {...rest} /> : <Navigate to="/login" replace />;
};

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/" element={<PrivateRoute element={LiveAttendanceCapture} />} />
        <Route path="/reports-and-analytics" element={<PrivateRoute element={ReportsAndAnalytics} />} />
        <Route path="/dashboard" element={<PrivateRoute element={Dashboard} />} />
        <Route path="/live-attendance-capture" element={<PrivateRoute element={LiveAttendanceCapture} />} />
        <Route path="/session-management" element={<PrivateRoute element={SessionManagement} />} />
        <Route path="/photo-management" element={<PrivateRoute element={PhotoManagement} />} />
        <Route path="/attendance-records" element={<PrivateRoute element={AttendanceRecords} />} />
        <Route path="/settings" element={<PrivateRoute element={Settings} />} />

        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;