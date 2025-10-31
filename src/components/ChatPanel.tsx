import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Send, Search, Smile, Paperclip, Phone, Video, MoreVertical, Heart, ThumbsUp, Laugh } from 'lucide-react';

interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  typing?: boolean;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  time: string;
  status: 'sent' | 'delivered' | 'read';
  reactions?: Array<{ emoji: string; count: number; users: string[] }>;
}

export function ChatPanel() {
  const [selectedChat, setSelectedChat] = useState<string | null>('2');
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      senderId: '2',
      content: 'Hi! I saw your post about the new project. Very interesting approach!',
      time: '10:30 AM',
      status: 'read'
    },
    {
      id: '2',
      senderId: '1',
      content: 'Thank you! I\'d love to discuss it further. Do you have time for a quick call?',
      time: '10:35 AM',
      status: 'read'
    },
    {
      id: '3',
      senderId: '2',
      content: 'Great! Let\'s schedule a meeting for next week.',
      time: '10:37 AM',
      status: 'delivered',
      reactions: [{ emoji: '👍', count: 1, users: ['1'] }]
    }
  ]);
  const [contacts, setContacts] = useState<ChatContact[]>([
    {
      id: '2',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      lastMessage: 'Great! Let\'s schedule a meeting for next week.',
      time: '2m ago',
      unread: 2,
      online: true,
      typing: false
    },
    {
      id: '3',
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      lastMessage: 'Thanks for the design feedback!',
      time: '1h ago',
      unread: 0,
      online: false
    },
    {
      id: '4',
      name: 'Emily Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1650784854945-264d5b0b6b07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwcHJvZmVzc2lvbmFscyUyMHRlYW18ZW58MXx8fHwxNzU3OTU0NDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      lastMessage: 'The data analysis looks promising.',
      time: '3h ago',
      unread: 1,
      online: true
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedContact = contacts.find(c => c.id === selectedChat);

  // Auto-scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate typing indicator
  useEffect(() => {
    if (newMessage.length > 0) {
      setIsTyping(true);
      const timer = setTimeout(() => setIsTyping(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [newMessage]);

  // Simulate random typing from contacts
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setContacts(prev => prev.map(contact => ({
          ...contact,
          typing: contact.id === selectedChat ? Math.random() > 0.7 : false
        })));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedChat]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg: Message = {
        id: Date.now().toString(),
        senderId: '1',
        content: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'sent'
      };
      
      setMessages(prev => [...prev, newMsg]);
      setNewMessage('');
      
      // Simulate message status updates
      setTimeout(() => {
        setMessages(prev => prev.map(msg => 
          msg.id === newMsg.id ? { ...msg, status: 'delivered' } : msg
        ));
      }, 1000);
      
      setTimeout(() => {
        setMessages(prev => prev.map(msg => 
          msg.id === newMsg.id ? { ...msg, status: 'read' } : msg
        ));
      }, 2000);

      // Simulate response from contact
      setTimeout(() => {
        const responses = [
          "That's a great point!",
          "I completely agree.",
          "Let me think about that.",
          "Sounds good to me!",
          "I'll get back to you on this."
        ];
        const responseMsg: Message = {
          id: (Date.now() + 1).toString(),
          senderId: selectedChat || '2',
          content: responses[Math.floor(Math.random() * responses.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'delivered'
        };
        setMessages(prev => [...prev, responseMsg]);
      }, 3000);
    }
  };

  const addReaction = (messageId: string, emoji: string) => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === messageId) {
        const existingReaction = msg.reactions?.find(r => r.emoji === emoji);
        if (existingReaction) {
          if (existingReaction.users.includes('1')) {
            // Remove reaction
            return {
              ...msg,
              reactions: msg.reactions?.map(r => 
                r.emoji === emoji 
                  ? { ...r, count: r.count - 1, users: r.users.filter(u => u !== '1') }
                  : r
              ).filter(r => r.count > 0)
            };
          } else {
            // Add reaction
            return {
              ...msg,
              reactions: msg.reactions?.map(r => 
                r.emoji === emoji 
                  ? { ...r, count: r.count + 1, users: [...r.users, '1'] }
                  : r
              )
            };
          }
        } else {
          // New reaction
          return {
            ...msg,
            reactions: [...(msg.reactions || []), { emoji, count: 1, users: ['1'] }]
          };
        }
      }
      return msg;
    }));
  };

  const getStatusIcon = (status: Message['status']) => {
    switch (status) {
      case 'sent':
        return <div className="w-2 h-2 bg-gray-400 rounded-full"></div>;
      case 'delivered':
        return <div className="w-2 h-2 bg-blue-400 rounded-full"></div>;
      case 'read':
        return <div className="w-2 h-2 bg-green-400 rounded-full"></div>;
    }
  };

  return (
    <motion.div 
      className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Contacts List */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card className="lg:col-span-1 h-full">
          <CardHeader>
            <CardTitle>Messages</CardTitle>
            <motion.div 
              className="relative"
              whileFocus={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 transition-all duration-300 focus:ring-2 focus:ring-blue-500"
              />
            </motion.div>
          </CardHeader>
          <CardContent className="p-0">
            <motion.div className="space-y-1">
              <AnimatePresence>
                {filteredContacts.map((contact, index) => (
                  <motion.button
                    key={contact.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedChat(contact.id)}
                    className={`w-full p-4 text-left hover:bg-gray-50 transition-all duration-300 border-b ${
                      selectedChat === contact.id ? 'bg-blue-50 border-r-4 border-r-blue-600 shadow-sm' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={contact.avatar} alt={contact.name} />
                            <AvatarFallback>
                              {contact.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        </motion.div>
                        {contact.online && (
                          <motion.div 
                            className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="truncate">{contact.name}</p>
                          <p className="text-xs text-gray-500">{contact.time}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-gray-600 truncate">
                            {contact.typing ? (
                              <motion.span
                                className="text-blue-600"
                                animate={{ opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              >
                                typing...
                              </motion.span>
                            ) : (
                              contact.lastMessage
                            )}
                          </p>
                        </div>
                      </div>
                      
                      {contact.unread > 0 && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                          <Badge variant="default" className="h-5 w-5 p-0 text-xs">
                            {contact.unread}
                          </Badge>
                        </motion.div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Chat Area */}
      <motion.div
        className="lg:col-span-2"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="h-full flex flex-col">
          {selectedContact ? (
            <>
              {/* Chat Header */}
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <CardHeader className="flex-row items-center space-y-0 border-b bg-gradient-to-r from-blue-50 to-indigo-50">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Avatar className="h-10 w-10 mr-3">
                      <AvatarImage src={selectedContact.avatar} alt={selectedContact.name} />
                      <AvatarFallback>
                        {selectedContact.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </motion.div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{selectedContact.name}</CardTitle>
                    <p className="text-sm text-gray-600">
                      {selectedContact.online ? (
                        <motion.span
                          className="text-green-600"
                          animate={{ opacity: [0.7, 1, 0.7] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          Online
                        </motion.span>
                      ) : (
                        'Offline'
                      )}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="sm">
                        <Video className="h-4 w-4" />
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </div>
                </CardHeader>
              </motion.div>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className={`flex ${message.senderId === '1' ? 'justify-end' : 'justify-start'}`}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="group"
                      >
                        <motion.div
                          className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-sm ${
                            message.senderId === '1'
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                              : 'bg-white text-gray-900 border'
                          }`}
                          whileHover={{ 
                            boxShadow: message.senderId === '1' 
                              ? '0 10px 25px rgba(59, 130, 246, 0.3)'
                              : '0 10px 25px rgba(0, 0, 0, 0.1)'
                          }}
                        >
                          <p className="text-sm leading-relaxed">{message.content}</p>
                          <div className="flex items-center justify-between mt-2">
                            <p className={`text-xs ${
                              message.senderId === '1' ? 'text-blue-100' : 'text-gray-500'
                            }`}>
                              {message.time}
                            </p>
                            {message.senderId === '1' && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.5 }}
                              >
                                {getStatusIcon(message.status)}
                              </motion.div>
                            )}
                          </div>
                          
                          {/* Reactions */}
                          {message.reactions && message.reactions.length > 0 && (
                            <motion.div 
                              className="flex flex-wrap gap-1 mt-2"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 }}
                            >
                              {message.reactions.map((reaction, idx) => (
                                <motion.button
                                  key={idx}
                                  className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-2 py-1 text-xs flex items-center space-x-1"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => addReaction(message.id, reaction.emoji)}
                                >
                                  <span>{reaction.emoji}</span>
                                  <span>{reaction.count}</span>
                                </motion.button>
                              ))}
                            </motion.div>
                          )}
                        </motion.div>
                        
                        {/* Quick reaction buttons */}
                        <motion.div
                          className="flex justify-center space-x-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          initial={{ y: 10, opacity: 0 }}
                          whileHover={{ y: 0, opacity: 1 }}
                        >
                          {['❤️', '👍', '😂'].map((emoji) => (
                            <motion.button
                              key={emoji}
                              className="bg-white rounded-full p-1 shadow-lg border"
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.8 }}
                              onClick={() => addReaction(message.id, emoji)}
                            >
                              <span className="text-sm">{emoji}</span>
                            </motion.button>
                          ))}
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {/* Typing indicator */}
                <AnimatePresence>
                  {selectedContact?.typing && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gray-200 rounded-2xl px-4 py-3 max-w-xs">
                        <motion.div
                          className="flex space-x-1"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Message Input */}
              <motion.div 
                className="p-4 border-t bg-white"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
              >
                <div className="flex items-center space-x-2">
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                  </motion.div>
                  <motion.div
                    className="flex-1"
                    whileFocus={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="border-2 focus:border-blue-500 transition-all duration-300"
                    />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button variant="ghost" size="sm">
                      <Smile className="h-4 w-4" />
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={handleSendMessage} 
                      size="sm"
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                      disabled={!newMessage.trim()}
                    >
                      <motion.div
                        animate={newMessage.trim() ? { x: [0, 2, 0] } : {}}
                        transition={{ duration: 0.3 }}
                      >
                        <Send className="h-4 w-4" />
                      </motion.div>
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </>
          ) : (
            <CardContent className="flex-1 flex items-center justify-center">
              <motion.div
                className="text-center text-gray-500"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  animate={{ 
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  <Send className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                </motion.div>
                <p>Select a conversation to start messaging</p>
              </motion.div>
            </CardContent>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
}