import React, { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { AuthScreen } from './components/AuthScreen';
import { Dashboard } from './components/Dashboard';
import { VitalsLogging } from './components/VitalsLogging';
import { HealthWorkerConnect } from './components/HealthWorkerConnect';
import { PersonalizedFeed } from './components/PersonalizedFeed';
import { RemindersCalendar } from './components/RemindersCalendar';
import { Settings } from './components/Settings';
import { HealthAvatar } from './components/HealthAvatar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HealthFeed } from './components/health-feed/HealthFeed';
import { BookAppointment } from './components/appointments/BookAppointment';
import { Toaster } from './components/ui/sonner';

export type Screen = 'onboarding' | 'auth' | 'dashboard' | 'vitals' | 'health-worker' | 'feed' | 'reminders' | 'settings' | 'avatar' | 'new-feed' | 'appointments';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: 'user' | 'health-worker';
  language: string;
  healthScore: number;
  avatar: {
    type: 'seedling' | 'sprout' | 'plant' | 'tree';
    happiness: number;
    energy: number;
  };
}

export interface HealthData {
  bloodSugar: number[];
  bloodPressure: { systolic: number; diastolic: number }[];
  weight: number[];
  dates: string[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [user, setUser] = useState<User | null>(null);
  const [healthData, setHealthData] = useState<HealthData>({
    bloodSugar: [120, 115, 130, 125, 118],
    bloodPressure: [
      { systolic: 120, diastolic: 80 },
      { systolic: 118, diastolic: 78 },
      { systolic: 125, diastolic: 82 },
      { systolic: 122, diastolic: 79 },
      { systolic: 119, diastolic: 77 },
    ],
    weight: [70, 69.5, 70.2, 69.8, 69.6],
    dates: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  });

  // Mock authentication check
  useEffect(() => {
    const savedUser = localStorage.getItem('healthApp_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentScreen('dashboard');
    }
  }, []);

  const handleLogin = (userData: Omit<User, 'id' | 'healthScore' | 'avatar'>) => {
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      healthScore: 75,
      avatar: {
        type: 'sprout',
        happiness: 80,
        energy: 70,
      },
    };
    setUser(newUser);
    localStorage.setItem('healthApp_user', JSON.stringify(newUser));
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('healthApp_user');
    setCurrentScreen('onboarding');
  };

  const updateHealthData = (newData: Partial<HealthData>) => {
    setHealthData(prev => ({ ...prev, ...newData }));
    
    // Update avatar based on consistent health tracking
    if (user) {
      const updatedUser = {
        ...user,
        healthScore: Math.min(100, user.healthScore + 2),
        avatar: {
          ...user.avatar,
          happiness: Math.min(100, user.avatar.happiness + 5),
          energy: Math.min(100, user.avatar.energy + 3),
        },
      };
      setUser(updatedUser);
      localStorage.setItem('healthApp_user', JSON.stringify(updatedUser));
    }
  };

  const screenVariants = {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingFlow onComplete={() => setCurrentScreen('auth')} />;
      case 'auth':
        return <AuthScreen onLogin={handleLogin} />;
      case 'dashboard':
        return (
          <Dashboard
            user={user!}
            healthData={healthData}
            onNavigate={setCurrentScreen}
          />
        );
      case 'vitals':
        return (
          <VitalsLogging
            healthData={healthData}
            onUpdateData={updateHealthData}
            onBack={() => setCurrentScreen('dashboard')}
          />
        );
      case 'health-worker':
        return <HealthWorkerConnect onBack={() => setCurrentScreen('dashboard')} />;
      case 'feed':
        return <PersonalizedFeed user={user!} onBack={() => setCurrentScreen('dashboard')} />;
      case 'reminders':
        return <RemindersCalendar onBack={() => setCurrentScreen('dashboard')} />;
      case 'settings':
        return <Settings user={user!} onBack={() => setCurrentScreen('dashboard')} onLogout={handleLogout} />;
      case 'avatar':
        return <HealthAvatar user={user!} onBack={() => setCurrentScreen('dashboard')} />;
      case 'new-feed':
        return <HealthFeed user={user!} onBack={() => setCurrentScreen('dashboard')} />;
      case 'appointments':
        return <BookAppointment user={user!} onBack={() => setCurrentScreen('dashboard')} />;
      default:
        return <Dashboard user={user!} healthData={healthData} onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300">
      {/* Desktop Navigation Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white/95 backdrop-blur-sm px-6 py-4 shadow-xl">
          <div className="flex h-16 shrink-0 items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🏥</span>
              </div>
              <div>
                <h1 className="text-lg bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                  HealthBridge
                </h1>
                <p className="text-xs text-gray-500">Rural Health Platform</p>
              </div>
            </div>
          </div>
          
          {user && (
            <nav className="flex flex-1 flex-col">
              <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                  <ul role="list" className="-mx-2 space-y-1">
                    {[
                      { key: 'dashboard', label: 'Dashboard', icon: '📊' },
                      { key: 'vitals', label: 'Log Vitals', icon: '❤️' },
                      { key: 'health-worker', label: 'Health Workers', icon: '👩‍⚕️' },
                      { key: 'feed', label: 'Health Feed', icon: '📰' },
                      { key: 'reminders', label: 'Reminders', icon: '⏰' },
                      { key: 'avatar', label: 'Health Avatar', icon: '🌱' },
                      { key: 'settings', label: 'Settings', icon: '⚙️' },
                      { key: 'new-feed', label: 'New Feed', icon: '📜' },
                      { key: 'appointments', label: 'Appointments', icon: '📅' },
                    ].map((item) => (
                      <li key={item.key}>
                        <button
                          onClick={() => setCurrentScreen(item.key as Screen)}
                          className={`group flex gap-x-3 rounded-md p-2 text-sm leading-6 w-full text-left transition-colors ${
                            currentScreen === item.key
                              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-sm'
                              : 'text-gray-700 hover:text-emerald-600 hover:bg-gray-50'
                          }`}
                        >
                          <span className="text-lg">{item.icon}</span>
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="mt-auto">
                  <button
                    onClick={handleLogout}
                    className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm leading-6 text-gray-700 hover:bg-red-50 hover:text-red-600 w-full text-left transition-colors"
                  >
                    <span className="text-lg">🚪</span>
                    Sign out
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-72">
        <div className="min-h-screen bg-white/90 backdrop-blur-sm relative overflow-hidden">
          {/* Static background elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
            <div
              className="absolute w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full"
              style={{ top: '10%', left: '20%' }}
            />
            <div
              className="absolute w-24 h-24 bg-gradient-to-r from-pink-400/20 to-orange-400/20 rounded-full"
              style={{ top: '60%', right: '10%' }}
            />
          </div>

          {/* Screen Content */}
          <div className="relative z-10 transition-opacity duration-300">
            {renderScreen()}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {user && currentScreen !== 'onboarding' && currentScreen !== 'auth' && (
        <MobileBottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}
      
      {/* Toast Notifications */}
      <Toaster />
    </div>
  );
}