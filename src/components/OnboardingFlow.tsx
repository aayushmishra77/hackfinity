import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ChevronRight, Globe, Heart, Users, Bell, Sparkles } from 'lucide-react';

interface OnboardingFlowProps {
  onComplete: () => void;
}

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
];

const features = [
  {
    icon: Heart,
    title: 'Daily Vitals Tracking',
    description: 'Log your blood sugar, BP, and weight with beautiful visualizations',
    color: 'from-red-400 to-pink-500',
  },
  {
    icon: Users,
    title: 'Health Worker Connect',
    description: 'Direct chat and video calls with verified ASHA workers',
    color: 'from-blue-400 to-indigo-500',
  },
  {
    icon: Sparkles,
    title: 'Health Avatar',
    description: 'Your virtual companion that grows with your health journey',
    color: 'from-purple-400 to-pink-500',
  },
  {
    icon: Bell,
    title: 'Smart Reminders',
    description: 'Personalized medication and appointment reminders',
    color: 'from-green-400 to-teal-500',
  },
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const nextStep = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const renderWelcomeScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 lg:p-12 text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="w-24 h-24 lg:w-32 lg:h-32 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center mb-4 shadow-2xl">
          <Heart className="w-12 h-12 lg:w-16 lg:h-16 text-white" />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-4 bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent text-3xl lg:text-4xl"
      >
        HealthBridge
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-gray-600 mb-8 leading-relaxed text-lg lg:text-xl max-w-md"
      >
        Bridging the Rural Health Divide
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <Button
          onClick={nextStep}
          className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 px-8 py-3 lg:px-12 lg:py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
        >
          Get Started
          <ChevronRight className="ml-2 w-5 h-5" />
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent"
      />
    </div>
  );

  const renderLanguageSelection = () => (
    <div className="p-6 lg:p-12 min-h-screen max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <Globe className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 text-blue-500" />
        <h2 className="mb-2 text-2xl lg:text-3xl">Choose Your Language</h2>
        <p className="text-gray-600 lg:text-lg">Select your preferred language for the app</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4 mb-8">
        {languages.map((lang, index) => (
          <motion.div
            key={lang.code}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={`p-4 lg:p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedLanguage === lang.code
                  ? 'ring-2 ring-blue-500 bg-blue-50 shadow-md'
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => setSelectedLanguage(lang.code)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium lg:text-lg">{lang.name}</p>
                  <p className="text-gray-600 lg:text-base">{lang.native}</p>
                </div>
                {selectedLanguage === lang.code && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-6 h-6 lg:w-8 lg:h-8 bg-blue-500 rounded-full flex items-center justify-center"
                  >
                    <div className="w-2 h-2 lg:w-3 lg:h-3 bg-white rounded-full" />
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Button
        onClick={nextStep}
        className="w-full lg:max-w-md lg:mx-auto lg:block bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 py-3 lg:py-4 rounded-full shadow-lg text-lg"
      >
        Continue
      </Button>
    </div>
  );

  const renderFeatureTutorial = () => (
    <div className="p-6 lg:p-12 min-h-screen max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="mb-2 text-2xl lg:text-3xl">Powerful Features</h2>
        <p className="text-gray-600 lg:text-lg">Everything you need for better health management</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="p-6 lg:p-8 hover:shadow-lg transition-shadow duration-300 h-full">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 lg:w-8 lg:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 lg:text-xl">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed lg:text-base">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Button
        onClick={nextStep}
        className="w-full lg:max-w-md lg:mx-auto lg:block bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 py-3 lg:py-4 rounded-full shadow-lg text-lg"
      >
        Start Your Health Journey
      </Button>
    </div>
  );

  const screens = [renderWelcomeScreen, renderLanguageSelection, renderFeatureTutorial];

  return (
    <motion.div
      key={step}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {screens[step]()}
    </motion.div>
  );
}