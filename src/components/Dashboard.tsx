import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { 
  ArrowLeft, 
  User, 
  Heart, 
  Activity, 
  Scale, 
  MessageCircle, 
  Calendar, 
  Settings,
  Sparkles,
  TrendingUp,
  Bell,
  Plus
} from 'lucide-react';
import type { Screen, User as UserType, HealthData } from '../App';

interface DashboardProps {
  user: UserType;
  healthData: HealthData;
  onNavigate: (screen: Screen) => void;
}

export function Dashboard({ user, healthData, onNavigate }: DashboardProps) {
  const chartData = healthData.dates.map((date, index) => ({
    date,
    bloodSugar: healthData.bloodSugar[index],
    weight: healthData.weight[index],
    systolic: healthData.bloodPressure[index]?.systolic,
  }));

  const reminders = [
    { time: '09:00 AM', title: 'Morning Medication', type: 'medicine' },
    { time: '02:00 PM', title: 'Blood Sugar Check', type: 'vitals' },
    { time: '06:00 PM', title: 'Evening Walk', type: 'exercise' },
  ];

  const healthTips = [
    {
      title: 'Hydration Reminder',
      content: 'Drink at least 8 glasses of water daily',
      image: 'water-glass',
      category: 'wellness'
    },
    {
      title: 'Diabetic Diet Tips',
      content: 'Include fiber-rich foods in your meals',
      image: 'healthy-food',
      category: 'nutrition'
    },
    {
      title: '5-Minute Exercise',
      content: 'Quick morning stretches for better circulation',
      image: 'exercise',
      category: 'fitness'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 p-4 sm:p-6 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center cursor-pointer lg:hidden hover:bg-white/30 transition-colors"
                onClick={() => onNavigate('avatar')}
              >
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl lg:text-2xl">Welcome back, {user.name}</h1>
                <p className="text-emerald-100 text-sm lg:text-base">Your health journey continues</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('settings')}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center lg:hidden hover:bg-white/30 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          </div>

          {/* Health Score */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 lg:p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white/90">Health Score</h3>
              <Badge className="bg-white/20 text-white border-white/30">
                {user.healthScore}/100
              </Badge>
            </div>
            <Progress value={user.healthScore} className="h-2 bg-white/20" />
            <p className="text-emerald-100 text-sm mt-2">Great progress this week! 📈</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Quick Actions - Responsive Grid */}
        <div>
          <h2 className="mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card 
              className="p-4 lg:p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-l-4 border-l-red-400 h-full"
              onClick={() => onNavigate('vitals')}
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-red-500" />
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="text-sm lg:text-base">Log Vitals</h3>
                  <p className="text-xs text-gray-600">BP, Sugar, Weight</p>
                </div>
              </div>
            </Card>

            <Card 
              className="p-4 lg:p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-400 h-full"
              onClick={() => onNavigate('health-worker')}
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-blue-500" />
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="text-sm lg:text-base">Connect</h3>
                  <p className="text-xs text-gray-600">Health Worker</p>
                </div>
              </div>
            </Card>

            <Card 
              className="p-4 lg:p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-l-4 border-l-purple-400 h-full hidden lg:block"
              onClick={() => onNavigate('avatar')}
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="text-sm lg:text-base">Avatar</h3>
                  <p className="text-xs text-gray-600">Health Companion</p>
                </div>
              </div>
            </Card>

            <Card 
              className="p-4 lg:p-6 cursor-pointer hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-400 h-full hidden lg:block"
              onClick={() => onNavigate('reminders')}
            >
              <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-500" />
                </div>
                <div className="text-center lg:text-left">
                  <h3 className="text-sm lg:text-base">Reminders</h3>
                  <p className="text-xs text-gray-600">Schedule & Track</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Charts and Vitals */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Vitals Chart */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Daily Vitals Trend</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('vitals')}
                  className="text-blue-500 hover:text-blue-600"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
              <div className="h-48 lg:h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="bloodSugar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="date" axisLine={false} tickLine={false} className="text-xs" />
                    <YAxis hide />
                    <Area
                      type="monotone"
                      dataKey="bloodSugar"
                      stroke="#ef4444"
                      strokeWidth={2}
                      fill="url(#bloodSugar)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t">
                <div className="text-center">
                  <p className="text-xs text-gray-600">Latest Reading</p>
                  <p className="font-medium text-red-500">
                    {healthData.bloodSugar[healthData.bloodSugar.length - 1]} mg/dL
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600">Trend</p>
                  <div className="flex items-center text-green-500">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm">Improving</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Personalized Health Feed */}
            <Card className="p-6 lg:hidden">
              <div className="flex items-center justify-between mb-4">
                <h3>Health Tips for You</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('feed')}
                  className="text-orange-500 hover:text-orange-600"
                >
                  See More
                </Button>
              </div>
              <div className="space-y-4">
                {healthTips.slice(0, 2).map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-100"
                  >
                    <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <Activity className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-orange-800">{tip.title}</h4>
                      <p className="text-xs text-orange-600 mt-1">{tip.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column - Sidebar Content */}
          <div className="space-y-6">
            {/* Today's Reminders */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Today's Reminders</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('reminders')}
                  className="text-purple-500 hover:text-purple-600"
                >
                  View All
                </Button>
              </div>
              <div className="space-y-3">
                {reminders.map((reminder, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{reminder.title}</p>
                      <p className="text-xs text-gray-600">{reminder.time}</p>
                    </div>
                    <Bell className="w-4 h-4 text-gray-400" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Health Feed - Desktop Only */}
            <Card className="p-6 hidden lg:block">
              <div className="flex items-center justify-between mb-4">
                <h3>Health Tips</h3>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onNavigate('feed')}
                  className="text-orange-500 hover:text-orange-600"
                >
                  See More
                </Button>
              </div>
              <div className="space-y-4">
                {healthTips.slice(0, 3).map((tip, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg border border-orange-100"
                  >
                    <div className="w-8 h-8 bg-orange-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <Activity className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-orange-800">{tip.title}</h4>
                      <p className="text-xs text-orange-600 mt-1">{tip.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Navigation Spacer */}
        <div className="h-20 lg:h-4"></div>
      </div>
    </div>
  );
}