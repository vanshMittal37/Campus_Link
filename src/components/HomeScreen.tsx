import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './ui/sidebar';
import { ProfileCard } from './ProfileCard';
import { UserCard } from './UserCard';
import { NotificationPanel } from './NotificationPanel';
import { ChatPanel } from './ChatPanel';
import { Button } from './ui/button';
import { Bell, MessageCircle, Users, Home, LogOut } from 'lucide-react';

interface HomeScreenProps {
  user: any;
  onLogout: () => void;
  onProfileClick: (user: any, status: 'connect' | 'pending') => void;
}

export function HomeScreen({ user, onLogout, onProfileClick }: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [connectionRequests, setConnectionRequests] = useState<{[key: string]: 'connect' | 'pending'}>({});

  // Mock data for other users
  const suggestedUsers = [
    {
      id: '2',
      name: 'Sarah Johnson',
      title: 'Product Manager',
      company: 'Innovation Inc',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      mutualConnections: 12
    },
    {
      id: '3',
      name: 'Michael Chen',
      title: 'UX Designer',
      company: 'Design Studio',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      mutualConnections: 8
    },
    {
      id: '4',
      name: 'Emily Rodriguez',
      title: 'Data Scientist',
      company: 'Analytics Co',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      mutualConnections: 15
    }
  ];

  const handleConnect = (userId: string) => {
    setConnectionRequests(prev => ({
      ...prev,
      [userId]: 'pending'
    }));
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'messages', label: 'Messages', icon: MessageCircle },
    { id: 'network', label: 'My Network', icon: Users }
  ];

  const renderContent = () => {
    const contentVariants = {
      hidden: { opacity: 0, x: 20 },
      visible: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: -20 }
    };

    switch (activeTab) {
      case 'notifications':
        return (
          <motion.div
            key="notifications"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <NotificationPanel />
          </motion.div>
        );
      case 'messages':
        return (
          <motion.div
            key="messages"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
          >
            <ChatPanel />
          </motion.div>
        );
      case 'network':
        return (
          <motion.div
            key="network"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              People you may know
            </motion.h2>
            <motion.div 
              className="grid gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, staggerChildren: 0.1 }}
            >
              {suggestedUsers.map((suggestedUser, index) => (
                <motion.div
                  key={suggestedUser.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <UserCard
                    user={suggestedUser}
                    connectionStatus={connectionRequests[suggestedUser.id] || 'connect'}
                    onConnect={() => handleConnect(suggestedUser.id)}
                    onProfileClick={() => onProfileClick(suggestedUser, connectionRequests[suggestedUser.id] || 'connect')}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        );
      default:
        return (
          <motion.div
            key="home"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <motion.div 
              className="bg-white rounded-lg p-6 shadow-sm border"
              whileHover={{ 
                boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                y: -2
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.h2 
                className="mb-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                People you may know
              </motion.h2>
              <motion.div 
                className="grid gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, staggerChildren: 0.1 }}
              >
                {suggestedUsers.map((suggestedUser, index) => (
                  <motion.div
                    key={suggestedUser.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <UserCard
                      user={suggestedUser}
                      connectionStatus={connectionRequests[suggestedUser.id] || 'connect'}
                      onConnect={() => handleConnect(suggestedUser.id)}
                      onProfileClick={() => onProfileClick(suggestedUser, connectionRequests[suggestedUser.id] || 'connect')}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        );
    }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Top Navigation */}
      <motion.header 
        className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <motion.h1 
                className="text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                CampusLink
              </motion.h1>
            </div>
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onLogout}
                  className="hover:bg-red-50 hover:text-red-600 transition-all duration-300"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Left Sidebar - Profile */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <ProfileCard user={user} />
            
            {/* Navigation Menu */}
            <motion.div 
              className="mt-6 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm border overflow-hidden"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-4 py-3 border-b last:border-b-0 hover:bg-blue-50 transition-all duration-300 ${
                    activeTab === item.id ? 'bg-blue-50 text-blue-600 border-r-4 border-r-blue-600 shadow-sm' : ''
                  }`}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  whileHover={{ 
                    x: 4,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    animate={activeTab === item.id ? { 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1]
                    } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    <item.icon className="h-5 w-5 mr-3" />
                  </motion.div>
                  {item.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <motion.div 
            className="lg:col-span-3"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              {renderContent()}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}