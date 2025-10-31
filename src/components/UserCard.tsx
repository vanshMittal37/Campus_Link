import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface UserCardProps {
  user: {
    id: string;
    name: string;
    title: string;
    company: string;
    avatar: string;
    mutualConnections: number;
  };
  connectionStatus: 'connect' | 'pending';
  onConnect: () => void;
  onProfileClick: () => void;
}

export function UserCard({ user, connectionStatus, onConnect, onProfileClick }: UserCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2 }
      }}
    >
      <Card className="overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-white/80 backdrop-blur-sm">
        <motion.div
          whileHover={{
            background: "linear-gradient(45deg, rgba(59, 130, 246, 0.05), rgba(147, 51, 234, 0.05))"
          }}
          transition={{ duration: 0.3 }}
        >
          <CardContent className="p-6">
            <div className="flex items-start space-x-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                onClick={onProfileClick}
                className="cursor-pointer"
              >
                <Avatar className="h-16 w-16 ring-2 ring-blue-100 ring-offset-2">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1 cursor-pointer" onClick={onProfileClick}>
                    <motion.h3 
                      className="text-lg text-gray-900 truncate hover:text-blue-600 transition-colors duration-200"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {user.name}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-600"
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {user.title}
                    </motion.p>
                    <motion.p 
                      className="text-gray-500"
                      initial={{ opacity: 0.7 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      {user.company}
                    </motion.p>
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                    >
                      <Badge 
                        variant="outline" 
                        className="mt-2 border-blue-200 text-blue-700 hover:bg-blue-50 transition-colors duration-300"
                      >
                        {user.mutualConnections} mutual connections
                      </Badge>
                    </motion.div>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="ml-4"
                  >
                    <Button
                      variant={connectionStatus === 'pending' ? 'secondary' : 'default'}
                      size="sm"
                      onClick={onConnect}
                      disabled={connectionStatus === 'pending'}
                      className={`transition-all duration-300 ${
                        connectionStatus === 'pending' 
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
                      }`}
                    >
                      <motion.span
                        animate={connectionStatus === 'pending' ? {
                          scale: [1, 1.05, 1],
                        } : {}}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        {connectionStatus === 'pending' ? 'Pending' : 'Connect'}
                      </motion.span>
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </CardContent>
        </motion.div>
      </Card>
    </motion.div>
  );
}