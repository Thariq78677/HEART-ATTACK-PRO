import React, { useState, useEffect } from 'react';
import { 
  User, Bell, ChevronLeft, 
  LayoutDashboard, BarChart2, Zap, AlertCircle,
  TrendingUp, Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';

// --- Screens ---
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import AuthScreen from './screens/AuthScreen';
import Dashboard from './screens/Dashboard';
import Analytics from './screens/Analytics';
import AIInsights from './screens/AIInsights';
import Emergency from './screens/Emergency';
import Profile from './screens/Profile';
import DevicePairing from './screens/DevicePairing';
import DetailScreen from './screens/DetailScreen';
import DoctorDashboard from './screens/DoctorDashboard';
import Notifications from './screens/Notifications';

function AppContent() {
  const { user, loading: authLoading, logout } = useAuth();
  const [screen, setScreen] = useState('splash');
  const [theme, setTheme] = useState('light');
  const [selectedMetric, setSelectedMetric] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Protected Route Logic
  useEffect(() => {
    if (!authLoading) {
      if (!user && !['splash', 'onboarding', 'auth'].includes(screen)) {
        setScreen('auth');
      } else if (user && ['splash', 'onboarding', 'auth'].includes(screen)) {
        setScreen('dashboard');
      }
    }
  }, [user, authLoading, screen]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const navigate = (newScreen, params = {}) => {
    if (params.metric) setSelectedMetric(params.metric);
    setScreen(newScreen);
  };

  const renderScreen = () => {
    if (authLoading) {
      return (
        <div className="loading-screen">
          <div className="spinner"></div>
          <p>Securing Connection...</p>
        </div>
      );
    }

    switch (screen) {
      case 'splash': return <SplashScreen onFinish={() => navigate('onboarding')} />;
      case 'onboarding': return <OnboardingScreen onFinish={() => navigate('auth')} />;
      case 'auth': return <AuthScreen onLogin={() => navigate('pairing')} />;
      case 'pairing': return <DevicePairing onFinish={() => navigate('dashboard')} />;
      case 'dashboard': return <Dashboard onNavigate={navigate} />;
      case 'analytics': return <Analytics onNavigate={navigate} />;
      case 'ai-insights': return <AIInsights onNavigate={navigate} />;
      case 'emergency': return <Emergency onNavigate={navigate} />;
      case 'profile': return <Profile onNavigate={navigate} toggleTheme={toggleTheme} theme={theme} onLogout={logout} />;
      case 'detail': return <DetailScreen metric={selectedMetric} onBack={() => navigate('dashboard')} />;
      case 'doctor-dashboard': return <DoctorDashboard onBack={() => navigate('dashboard')} />;
      case 'notifications': return <Notifications onBack={() => navigate('dashboard')} />;
      default: return <Dashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="mobile-container">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
      
      {user && ['dashboard', 'analytics', 'ai-insights', 'emergency', 'profile'].includes(screen) && (
        <NavBar active={screen} onNavigate={navigate} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function NavBar({ active, onNavigate }) {
  const tabs = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Home' },
    { id: 'analytics', icon: BarChart2, label: 'Analytics' },
    { id: 'ai-insights', icon: Zap, label: 'Insights' },
    { id: 'emergency', icon: AlertCircle, label: 'SOS' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="nav-bar glass-card">
      {tabs.map((tab) => (
        <button 
          key={tab.id}
          className={`nav-item ${active === tab.id ? 'active' : ''}`}
          onClick={() => onNavigate(tab.id)}
        >
          <tab.icon size={24} strokeWidth={active === tab.id ? 2.5 : 2} />
          <span>{tab.label}</span>
        </button>
      ))}
      <style>{`
        .nav-bar {
          display: flex;
          justify-content: space-around;
          padding: 12px 0 34px 0;
          border-radius: 32px 32px 0 0;
          position: sticky;
          bottom: 0;
          width: 100%;
          border-bottom: none;
          z-index: 100;
        }
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: none;
          border: none;
          color: var(--text-secondary);
          gap: 4px;
          cursor: pointer;
          transition: 0.3s;
          flex: 1;
        }
        .nav-item.active {
          color: var(--primary);
        }
        .nav-item span {
          font-size: 10px;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
