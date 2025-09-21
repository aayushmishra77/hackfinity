import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, MessageCircle, Phone, Video, Star, MapPin, Calendar, Clock, Send, Smile } from 'lucide-react';

interface HealthWorkerConnectProps {
  onBack: () => void;
}

const healthWorkers = [
  {
    id: 1,
    name: 'Dr. Priya Sharma',
    role: 'ASHA Worker',
    specialization: 'Diabetes Care',
    rating: 4.8,
    experience: '5 years',
    location: 'Rural Health Center, Village A',
    distance: '2.3 km',
    availability: 'Available',
    languages: ['Hindi', 'English'],
    image: '👩‍⚕️',
    consultationFee: 'Free',
  },
  {
    id: 2,
    name: 'Nurse Anita Devi',
    role: 'Health Volunteer',
    specialization: 'General Health',
    rating: 4.7,
    experience: '3 years',
    location: 'Community Health Post',
    distance: '1.8 km',
    availability: 'Busy',
    languages: ['Hindi', 'Gujarati'],
    image: '👩‍⚕️',
    consultationFee: 'Free',
  },
  {
    id: 3,
    name: 'Dr. Ramesh Kumar',
    role: 'Medical Officer',
    specialization: 'Hypertension',
    rating: 4.9,
    experience: '8 years',
    location: 'Primary Health Center',
    distance: '5.1 km',
    availability: 'Available',
    languages: ['Hindi', 'English', 'Bengali'],
    image: '👨‍⚕️',
    consultationFee: '₹50',
  },
];

const chatMessages = [
  { id: 1, sender: 'Dr. Priya Sharma', message: 'Hello! How are you feeling today?', time: '10:30 AM', isMe: false },
  { id: 2, sender: 'Me', message: 'Hi doctor, I have been feeling a bit tired lately.', time: '10:32 AM', isMe: true },
  { id: 3, sender: 'Dr. Priya Sharma', message: 'I see. Have you been taking your medications regularly?', time: '10:33 AM', isMe: false },
  { id: 4, sender: 'Me', message: 'Yes, I take them every morning.', time: '10:35 AM', isMe: true },
  { id: 5, sender: 'Dr. Priya Sharma', message: 'That\'s good. Let\'s check your recent vitals. Can you share your latest readings?', time: '10:36 AM', isMe: false },
];

export function HealthWorkerConnect({ onBack }: HealthWorkerConnectProps) {
  const [activeTab, setActiveTab] = useState('workers');
  const [selectedWorker, setSelectedWorker] = useState<typeof healthWorkers[0] | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [showChat, setShowChat] = useState(false);

  const handleStartChat = (worker: typeof healthWorkers[0]) => {
    setSelectedWorker(worker);
    setShowChat(true);
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // In real app, would send message to backend
      setChatMessage('');
    }
  };

  if (showChat && selectedWorker) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
        {/* Chat Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowChat(false)}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                <ArrowLeft className="w-5 h-5" />
              </motion.button>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                  {selectedWorker.image}
                </div>
                <div>
                  <h2 className="text-lg">{selectedWorker.name}</h2>
                  <p className="text-blue-100 text-sm">{selectedWorker.role}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Phone className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Video className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
          {chatMessages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.isMe ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-2xl ${
                message.isMe 
                  ? 'bg-blue-500 text-white ml-4' 
                  : 'bg-white shadow-sm mr-4'
              }`}>
                <p className="text-sm">{message.message}</p>
                <p className={`text-xs mt-2 ${
                  message.isMe ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {message.time}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-white border-t">
          <div className="flex items-center space-x-3">
            <Input
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <Button
              onClick={handleSendMessage}
              className="bg-blue-500 hover:bg-blue-600 px-4"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <h1>Health Worker Connect</h1>
          <div className="w-10 h-10" />
        </div>
      </motion.div>

      <div className="p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
              <TabsTrigger value="workers">Find Workers</TabsTrigger>
              <TabsTrigger value="appointments">Appointments</TabsTrigger>
            </TabsList>

            {/* Health Workers Tab */}
            <TabsContent value="workers" className="space-y-4">
              {healthWorkers.map((worker, index) => (
                <motion.div
                  key={worker.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-start space-x-4">
                      {/* Avatar */}
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full flex items-center justify-center text-2xl shadow-lg">
                        {worker.image}
                      </div>

                      {/* Worker Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="mb-1">{worker.name}</h3>
                            <p className="text-sm text-gray-600">{worker.role}</p>
                            <p className="text-sm text-blue-600">{worker.specialization}</p>
                          </div>
                          <Badge 
                            className={worker.availability === 'Available' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}
                          >
                            {worker.availability}
                          </Badge>
                        </div>

                        {/* Rating and Experience */}
                        <div className="flex items-center space-x-4 mb-3">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span className="text-sm">{worker.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{worker.experience}</span>
                          </div>
                        </div>

                        {/* Location */}
                        <div className="flex items-center space-x-1 mb-3">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">{worker.location}</span>
                          <span className="text-sm text-blue-600">({worker.distance})</span>
                        </div>

                        {/* Languages */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {worker.languages.map((lang) => (
                            <Badge key={lang} variant="secondary" className="text-xs">
                              {lang}
                            </Badge>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center space-x-3">
                          <Button
                            onClick={() => handleStartChat(worker)}
                            className="bg-blue-500 hover:bg-blue-600 flex items-center space-x-2"
                            disabled={worker.availability === 'Busy'}
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Chat</span>
                          </Button>
                          <Button
                            variant="outline"
                            className="flex items-center space-x-2"
                            disabled={worker.availability === 'Busy'}
                          >
                            <Phone className="w-4 h-4" />
                            <span>Call</span>
                          </Button>
                          <Button
                            variant="outline"
                            className="flex items-center space-x-2"
                            disabled={worker.availability === 'Busy'}
                          >
                            <Calendar className="w-4 h-4" />
                            <span>Book</span>
                          </Button>
                        </div>

                        {/* Consultation Fee */}
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-gray-600">
                            Consultation: <span className="font-medium text-green-600">{worker.consultationFee}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            {/* Appointments Tab */}
            <TabsContent value="appointments" className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6">
                  <h3 className="mb-4">Upcoming Appointments</h3>
                  
                  {/* Sample appointment */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl">
                        👩‍⚕️
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">Dr. Priya Sharma</h4>
                        <p className="text-sm text-gray-600">Diabetes Follow-up</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span className="text-sm">Tomorrow, Sep 22</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span className="text-sm">10:00 AM</span>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Reschedule
                      </Button>
                    </div>

                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>No other appointments scheduled</p>
                      <Button className="mt-3" onClick={() => setActiveTab('workers')}>
                        Book New Appointment
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}