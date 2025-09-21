import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { ArrowLeft, Heart, Zap, Star, Gift, Trophy, Sparkles, Leaf } from 'lucide-react';
import type { User } from '../App';

interface HealthAvatarProps {
  user: User;
  onBack: () => void;
}

const avatarStages = {
  seedling: {
    emoji: '🌱',
    name: 'Health Seedling',
    description: 'Just starting your health journey!',
    color: 'from-green-300 to-emerald-400',
    nextStage: 'sprout',
    requirement: 40,
  },
  sprout: {
    emoji: '🌿',
    name: 'Wellness Sprout',
    description: 'Growing stronger every day!',
    color: 'from-emerald-400 to-green-500',
    nextStage: 'plant',
    requirement: 70,
  },
  plant: {
    emoji: '🪴',
    name: 'Health Guardian',
    description: 'Thriving with consistent care!',
    color: 'from-green-500 to-teal-500',
    nextStage: 'tree',
    requirement: 90,
  },
  tree: {
    emoji: '🌳',
    name: 'Wellness Master',
    description: 'A beacon of health and vitality!',
    color: 'from-teal-500 to-cyan-500',
    nextStage: null,
    requirement: 100,
  },
};

const achievements = [
  { 
    id: 'first-log', 
    title: 'First Steps', 
    description: 'Logged your first vital signs', 
    icon: Heart, 
    earned: true,
    date: '2024-01-15'
  },
  { 
    id: 'week-streak', 
    title: 'Weekly Warrior', 
    description: 'Logged vitals for 7 days straight', 
    icon: Trophy, 
    earned: true,
    date: '2024-01-22'
  },
  { 
    id: 'health-improvement', 
    title: 'Getting Better', 
    description: 'Improved health score by 10 points', 
    icon: Star, 
    earned: false,
    date: null
  },
  { 
    id: 'perfect-month', 
    title: 'Perfect Month', 
    description: 'Logged vitals every day for a month', 
    icon: Gift, 
    earned: false,
    date: null
  },
];

const dailyTasks = [
  { task: 'Log morning vitals', completed: true, points: 10 },
  { task: 'Take medication', completed: true, points: 5 },
  { task: 'Drink 8 glasses of water', completed: false, points: 5 },
  { task: 'Walk for 30 minutes', completed: false, points: 15 },
  { task: 'Eat healthy meals', completed: true, points: 10 },
];

export function HealthAvatar({ user, onBack }: HealthAvatarProps) {
  const [activeTab, setActiveTab] = useState<'avatar' | 'achievements' | 'tasks'>('avatar');
  
  const currentStage = avatarStages[user.avatar.type];
  const completedTasks = dailyTasks.filter(task => task.completed).length;
  const totalPoints = dailyTasks.filter(task => task.completed).reduce((sum, task) => sum + task.points, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-gradient-to-r ${currentStage.color} p-6 text-white`}
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <h1>Health Avatar</h1>
          <div className="w-10 h-10" />
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* Tab Navigation */}
        <div className="flex bg-white rounded-xl p-1 shadow-sm">
          {[
            { key: 'avatar', label: 'Avatar', icon: Sparkles },
            { key: 'achievements', label: 'Badges', icon: Trophy },
            { key: 'tasks', label: 'Tasks', icon: Leaf },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <Button
                key={tab.key}
                variant={activeTab === tab.key ? 'default' : 'ghost'}
                className={`flex-1 flex items-center space-x-2 ${
                  activeTab === tab.key 
                    ? `bg-gradient-to-r ${currentStage.color} text-white` 
                    : 'text-gray-600'
                }`}
                onClick={() => setActiveTab(tab.key as 'avatar' | 'achievements' | 'tasks')}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </Button>
            );
          })}
        </div>

        {/* Avatar Tab */}
        {activeTab === 'avatar' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Avatar Display */}
            <Card className="p-8 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 opacity-50" />
              <div className="relative z-10">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-8xl mb-4"
                >
                  {currentStage.emoji}
                </motion.div>
                <h2 className="mb-2">{currentStage.name}</h2>
                <p className="text-gray-600 mb-4">{currentStage.description}</p>
                
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Heart className="w-5 h-5 text-red-500 mr-1" />
                      <span className="font-semibold">{user.avatar.happiness}%</span>
                    </div>
                    <p className="text-xs text-gray-600">Happiness</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Zap className="w-5 h-5 text-yellow-500 mr-1" />
                      <span className="font-semibold">{user.avatar.energy}%</span>
                    </div>
                    <p className="text-xs text-gray-600">Energy</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-2">
                      <Star className="w-5 h-5 text-blue-500 mr-1" />
                      <span className="font-semibold">{user.healthScore}</span>
                    </div>
                    <p className="text-xs text-gray-600">Health Score</p>
                  </div>
                </div>

                {/* Evolution Progress */}
                {currentStage.nextStage && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-600">Evolution Progress</p>
                      <Badge variant="secondary">
                        {user.healthScore}/{currentStage.requirement}
                      </Badge>
                    </div>
                    <Progress 
                      value={(user.healthScore / currentStage.requirement) * 100} 
                      className="h-3"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Next: {avatarStages[currentStage.nextStage].name}
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* Daily Status */}
            <Card className="p-6">
              <h3 className="mb-4">Today's Status</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600 mb-1">{completedTasks}</div>
                  <p className="text-sm text-green-700">Tasks Completed</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">{totalPoints}</div>
                  <p className="text-sm text-blue-700">Points Earned</p>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-4 ${achievement.earned ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' : 'bg-gray-50'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.earned 
                          ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow-lg' 
                          : 'bg-gray-200 text-gray-400'
                      }`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className={achievement.earned ? 'text-gray-800' : 'text-gray-500'}>
                            {achievement.title}
                          </h4>
                          {achievement.earned && (
                            <Badge className="bg-yellow-500 text-white text-xs">Earned</Badge>
                          )}
                        </div>
                        <p className={`text-sm ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                          {achievement.description}
                        </p>
                        {achievement.earned && achievement.date && (
                          <p className="text-xs text-yellow-600 mt-1">
                            Earned on {new Date(achievement.date).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Card className="p-6">
              <h3 className="mb-4">Daily Tasks</h3>
              <div className="space-y-3">
                {dailyTasks.map((task, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      task.completed ? 'bg-green-50 border border-green-200' : 'bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        task.completed 
                          ? 'bg-green-500 border-green-500' 
                          : 'border-gray-300'
                      }`}>
                        {task.completed && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <span className={task.completed ? 'text-green-700 line-through' : 'text-gray-700'}>
                        {task.task}
                      </span>
                    </div>
                    <Badge variant={task.completed ? 'default' : 'secondary'}>
                      +{task.points} pts
                    </Badge>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                <p className="text-center text-gray-600">
                  Complete all tasks to boost your avatar's happiness and energy! 🌟
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}