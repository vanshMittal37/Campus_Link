import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthScreen } from './components/AuthScreen';
import { HomeScreen } from './components/HomeScreen';
import { ProfileDetailScreen } from './components/ProfileDetailScreen';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'profile'>('home');
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [connectionStatus, setConnectionStatus] = useState<'connect' | 'pending'>('connect');

  const handleLogin = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('home');
    setSelectedProfile(null);
  };

  const handleProfileClick = (profileUser: any, status: 'connect' | 'pending') => {
    setSelectedProfile(profileUser);
    setConnectionStatus(status);
    setCurrentScreen('profile');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setSelectedProfile(null);
  };

  const handleConnectFromProfile = () => {
    setConnectionStatus('pending');
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {user ? (
          currentScreen === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              <HomeScreen 
                user={user} 
                onLogout={handleLogout} 
                onProfileClick={handleProfileClick}
              />
            </motion.div>
          ) : (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
            >
              <ProfileDetailScreen
                user={selectedProfile}
                connectionStatus={connectionStatus}
                onConnect={handleConnectFromProfile}
                onBack={handleBackToHome}
              />
            </motion.div>
          )
        ) : (
          <motion.div
            key="auth"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          >
            <AuthScreen onLogin={handleLogin} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}