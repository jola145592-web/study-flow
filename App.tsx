import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingTimer from './components/FloatingTimer';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Pomodoro from './pages/Pomodoro';
import Notes from './pages/Notes';
import Flashcards from './pages/Flashcards';
import { FeaturesPage, PricingPage } from './pages/Marketing';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Layout Component to wrap content
const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <FloatingTimer />
             <footer className="bg-white border-t border-gray-200 mt-auto">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} StudyFlow. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    )
}

const AppContent: React.FC = () => {
    return (
      <Layout>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            
            <Route 
            path="/dashboard" 
            element={
                <ProtectedRoute>
                <Dashboard />
                </ProtectedRoute>
            } 
            />
            <Route 
            path="/pomodoro" 
            element={
                <ProtectedRoute>
                <Pomodoro />
                </ProtectedRoute>
            } 
            />
            <Route 
            path="/notes" 
            element={
                <ProtectedRoute>
                <Notes />
                </ProtectedRoute>
            } 
            />
            <Route 
            path="/flashcards" 
            element={
                <ProtectedRoute>
                <Flashcards />
                </ProtectedRoute>
            } 
            />
        </Routes>
      </Layout>
    );
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
            <AppContent />
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;