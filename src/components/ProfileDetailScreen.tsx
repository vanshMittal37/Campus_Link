import { motion } from 'motion/react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ArrowLeft, MapPin, Calendar, Mail, Phone, Globe, Briefcase, GraduationCap, Award, Users } from 'lucide-react';

interface ProfileDetailScreenProps {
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
  onBack: () => void;
}

export function ProfileDetailScreen({ user, connectionStatus, onConnect, onBack }: ProfileDetailScreenProps) {
  // Extended profile data (in a real app, this would come from an API)
  const profileData = {
    ...user,
    location: 'San Francisco, CA',
    joinDate: 'Joined March 2023',
    email: `${user.name.toLowerCase().replace(' ', '.')}@${user.company.toLowerCase().replace(' ', '')}.com`,
    phone: '+1 (555) 123-4567',
    website: `www.${user.company.toLowerCase().replace(' ', '')}.com`,
    bio: `Passionate ${user.title.toLowerCase()} with 5+ years of experience in building innovative solutions. I love connecting with like-minded professionals and exploring new opportunities in the tech industry.`,
    experience: [
      {
        title: user.title,
        company: user.company,
        duration: '2023 - Present',
        description: 'Leading innovative projects and driving strategic initiatives to enhance user experience and business growth.'
      },
      {
        title: 'Senior Specialist',
        company: 'Previous Company',
        duration: '2021 - 2023',
        description: 'Developed and implemented solutions that improved efficiency by 40% and reduced costs significantly.'
      }
    ],
    education: [
      {
        degree: 'Master of Science in Computer Science',
        school: 'University of Technology',
        year: '2021'
      },
      {
        degree: 'Bachelor of Engineering',
        school: 'State University',
        year: '2019'
      }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'MongoDB', 'Leadership', 'Project Management'],
    achievements: [
      'Employee of the Year 2023',
      'Innovation Award Winner',
      'Tech Conference Speaker',
      'Certified Solutions Architect'
    ]
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <motion.header 
        className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50 shadow-sm"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={onBack}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </motion.button>
              <motion.h1 
                className="text-xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                CampusLink
              </motion.h1>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Profile Header Card */}
          <Card className="overflow-hidden">
            <motion.div
              className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <CardContent className="relative px-6 pb-6">
              <motion.div
                className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6 -mt-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <Avatar className="h-32 w-32 ring-4 ring-white shadow-xl">
                    <AvatarImage src={profileData.avatar} alt={profileData.name} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl">
                      {profileData.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>
                
                <div className="flex-1 min-w-0">
                  <motion.h1 
                    className="text-3xl text-gray-900 mb-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {profileData.name}
                  </motion.h1>
                  <motion.p 
                    className="text-xl text-gray-600 mb-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    {profileData.title}
                  </motion.p>
                  <motion.p 
                    className="text-gray-500 mb-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    {profileData.company}
                  </motion.p>
                  
                  <motion.div 
                    className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {profileData.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {profileData.joinDate}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {profileData.mutualConnections} mutual connections
                    </div>
                  </motion.div>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                  >
                    <Button
                      variant={connectionStatus === 'pending' ? 'secondary' : 'default'}
                      onClick={onConnect}
                      disabled={connectionStatus === 'pending'}
                      className={`transition-all duration-300 ${
                        connectionStatus === 'pending' 
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' 
                          : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
                      }`}
                    >
                      {connectionStatus === 'pending' ? 'Connection Pending' : 'Connect'}
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* About Section */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>About</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{profileData.bio}</p>
                </CardContent>
              </Card>

              {/* Experience Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Briefcase className="h-5 w-5 mr-2" />
                    Experience
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {profileData.experience.map((exp, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <div className="space-y-2">
                        <h3 className="text-lg text-gray-900">{exp.title}</h3>
                        <p className="text-gray-600">{exp.company} • {exp.duration}</p>
                        <p className="text-gray-700 text-sm">{exp.description}</p>
                      </div>
                      {index < profileData.experience.length - 1 && <Separator className="mt-6" />}
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Education Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {profileData.education.map((edu, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                    >
                      <div>
                        <h3 className="text-lg text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-600">{edu.school} • {edu.year}</p>
                      </div>
                      {index < profileData.education.length - 1 && <Separator className="mt-4" />}
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {/* Contact Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center text-sm">
                    <Mail className="h-4 w-4 mr-3 text-gray-400" />
                    <span className="text-gray-700">{profileData.email}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Phone className="h-4 w-4 mr-3 text-gray-400" />
                    <span className="text-gray-700">{profileData.phone}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Globe className="h-4 w-4 mr-3 text-gray-400" />
                    <span className="text-gray-700">{profileData.website}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, staggerChildren: 0.05 }}
                  >
                    {profileData.skills.map((skill, index) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.05 }}
                      >
                        <Badge variant="secondary" className="hover:bg-blue-100 transition-colors duration-200">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <motion.div 
                    className="space-y-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9, staggerChildren: 0.1 }}
                  >
                    {profileData.achievements.map((achievement, index) => (
                      <motion.div
                        key={achievement}
                        className="flex items-center text-sm text-gray-700"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9 + index * 0.1 }}
                      >
                        <Award className="h-3 w-3 mr-2 text-yellow-500" />
                        {achievement}
                      </motion.div>
                    ))}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}