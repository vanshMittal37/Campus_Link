import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { UserPlus, MessageCircle, Heart, Users } from 'lucide-react';

interface Notification {
  id: string;
  type: 'connection' | 'message' | 'like' | 'invite';
  user: {
    name: string;
    avatar: string;
  };
  message: string;
  time: string;
  unread: boolean;
}

export function NotificationPanel() {
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'connection',
      user: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      message: 'wants to connect with you',
      time: '2 hours ago',
      unread: true
    },
    {
      id: '2',
      type: 'message',
      user: {
        name: 'Michael Chen',
        avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      message: 'sent you a message',
      time: '5 hours ago',
      unread: true
    },
    {
      id: '3',
      type: 'like',
      user: {
        name: 'Emily Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      message: 'liked your post about React development',
      time: '1 day ago',
      unread: false
    },
    {
      id: '4',
      type: 'invite',
      user: {
        name: 'David Wilson',
        avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      },
      message: 'invited you to join "Frontend Developers" group',
      time: '2 days ago',
      unread: false
    }
  ];

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'connection':
        return <UserPlus className="h-4 w-4 text-blue-600" />;
      case 'message':
        return <MessageCircle className="h-4 w-4 text-green-600" />;
      case 'like':
        return <Heart className="h-4 w-4 text-red-600" />;
      case 'invite':
        return <Users className="h-4 w-4 text-purple-600" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50">
            <CardTitle className="flex items-center justify-between">
              <motion.span
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                Notifications
              </motion.span>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.3 }}
                whileHover={{ scale: 1.1 }}
              >
                <Badge 
                  variant="secondary"
                  className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700"
                >
                  <motion.span
                    animate={{ 
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }}
                  >
                    {notifications.filter(n => n.unread).length}
                  </motion.span>
                  {' '}new
                </Badge>
              </motion.div>
            </CardTitle>
          </CardHeader>
        </motion.div>
        <CardContent className="space-y-4 p-6">
          <AnimatePresence>
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ 
                  x: 4,
                  transition: { duration: 0.2 }
                }}
                className={`flex items-start space-x-3 p-4 rounded-xl transition-all duration-300 cursor-pointer ${
                  notification.unread 
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 shadow-sm' 
                    : 'hover:bg-gray-50 hover:shadow-sm'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Avatar className="h-12 w-12 ring-2 ring-white shadow-md">
                    <AvatarImage src={notification.user.avatar} alt={notification.user.name} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {notification.user.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start space-x-2">
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.3 + index * 0.1, type: "spring", stiffness: 200 }}
                      whileHover={{ 
                        scale: 1.2,
                        rotate: 10,
                        transition: { duration: 0.2 }
                      }}
                    >
                      {getIcon(notification.type)}
                    </motion.div>
                    <div className="flex-1">
                      <motion.p 
                        className="text-sm"
                        initial={{ opacity: 0.7 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                      >
                        <motion.span 
                          className="text-gray-900"
                          whileHover={{ x: 2 }}
                          transition={{ duration: 0.2 }}
                        >
                          {notification.user.name}
                        </motion.span>{' '}
                        <span className="text-gray-600">{notification.message}</span>
                      </motion.p>
                      <motion.p 
                        className="text-xs text-gray-500 mt-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        {notification.time}
                      </motion.p>
                    </div>
                    {notification.unread && (
                      <motion.div 
                        className="w-3 h-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1, type: "spring", stiffness: 300 }}
                        animate={{
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      />
                    )}
                  </div>
                  
                  {notification.type === 'connection' && (
                    <motion.div 
                      className="flex space-x-2 mt-3"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          size="sm" 
                          variant="default"
                          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-sm"
                        >
                          Accept
                        </Button>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                        >
                          Decline
                        </Button>
                      </motion.div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );
}