import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

interface AuthScreenProps {
  onLogin: (userData: any) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)',
          backgroundSize: '400% 400%'
        }}
      />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
        whileHover={{ y: -5 }}
        className="relative z-10"
      >
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-md">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CardHeader className="text-center pb-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05 }}
              >
                <CardTitle className="text-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  CampusLink
                </CardTitle>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <CardDescription className="text-gray-600">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={isSignup ? 'signup' : 'login'}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isSignup ? 'Create your professional profile' : 'Welcome back! Please sign in to your account'}
                    </motion.span>
                  </AnimatePresence>
                </CardDescription>
              </motion.div>
            </CardHeader>
          </motion.div>
          
          <CardContent className="space-y-6 pt-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={isSignup ? 'signup' : 'login'}
                initial={{ opacity: 0, x: isSignup ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isSignup ? -100 : 100 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 100 }}
              >
                {isSignup ? (
                  <SignupForm onSuccess={onLogin} />
                ) : (
                  <LoginForm onSuccess={onLogin} />
                )}
              </motion.div>
            </AnimatePresence>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  variant="link" 
                  onClick={() => setIsSignup(!isSignup)}
                  className="text-blue-600 hover:text-purple-600 transition-colors duration-300"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={isSignup ? 'toLogin' : 'toSignup'}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isSignup 
                        ? 'Already have an account? Sign in' 
                        : "Don't have an account? Sign up"
                      }
                    </motion.span>
                  </AnimatePresence>
                </Button>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}