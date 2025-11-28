import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import './styles/globals.css';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Protected pages
import Dashboard from './pages/Dashboard';
import UploadBill from './pages/UploadBill';
import LifestyleQuiz from './pages/LifestyleQuiz';
import WasteClassifier from './pages/WasteClassifier';
import CarbonFootprint from './pages/CarbonFootprint';
import Analytics from './pages/Analytics';
import ClimateSimulation from './pages/ClimateSimulation';

// Loading component
import Loader from './components/Loader';

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <Loader />;
  }
  
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

// Public Route wrapper (redirects if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <Loader />;
  }
  
  return !isAuthenticated() ? children : <Navigate to="/dashboard" replace />;
};

// Layout wrapper for protected routes
const ProtectedLayout = ({ children }) => {
  const location = useLocation();
  const hideFooter = ['/lifestyle-quiz', '/climate-simulation'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public routes */}
            <Route path="/" element={
              <PublicRoute>
                <Landing />
              </PublicRoute>
            } />
            
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            <Route path="/signup" element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            } />
            
            {/* Protected routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <Dashboard />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/upload-bill" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <UploadBill />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/lifestyle-quiz" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <LifestyleQuiz />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/waste-classifier" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <WasteClassifier />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/carbon-footprint" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <CarbonFootprint />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/analytics" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <Analytics />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            <Route path="/climate-simulation" element={
              <ProtectedRoute>
                <ProtectedLayout>
                  <ClimateSimulation />
                </ProtectedLayout>
              </ProtectedRoute>
            } />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;