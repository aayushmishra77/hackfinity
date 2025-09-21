import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowLeft, Heart, Droplets, Scale, Plus, TrendingUp, Calendar, Save } from 'lucide-react';
import type { HealthData } from '../App';

interface VitalsLoggingProps {
  healthData: HealthData;
  onUpdateData: (newData: Partial<HealthData>) => void;
  onBack: () => void;
}

export function VitalsLogging({ healthData, onUpdateData, onBack }: VitalsLoggingProps) {
  const [activeTab, setActiveTab] = useState('log');
  const [formData, setFormData] = useState({
    bloodSugar: '',
    systolic: '',
    diastolic: '',
    weight: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add new data points
    const newDate = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const updatedData = {
      bloodSugar: [...healthData.bloodSugar, parseInt(formData.bloodSugar)],
      bloodPressure: [...healthData.bloodPressure, {
        systolic: parseInt(formData.systolic),
        diastolic: parseInt(formData.diastolic)
      }],
      weight: [...healthData.weight, parseFloat(formData.weight)],
      dates: [...healthData.dates, newDate],
    };

    // Keep only last 7 entries
    if (updatedData.bloodSugar.length > 7) {
      updatedData.bloodSugar = updatedData.bloodSugar.slice(-7);
      updatedData.bloodPressure = updatedData.bloodPressure.slice(-7);
      updatedData.weight = updatedData.weight.slice(-7);
      updatedData.dates = updatedData.dates.slice(-7);
    }

    onUpdateData(updatedData);
    
    // Reset form
    setFormData({
      bloodSugar: '',
      systolic: '',
      diastolic: '',
      weight: '',
    });

    // Show success feedback
    alert('Vitals logged successfully! 🎉');
  };

  const getBloodSugarStatus = (value: number) => {
    if (value < 70) return { status: 'Low', color: 'text-blue-500', bg: 'bg-blue-50' };
    if (value <= 140) return { status: 'Normal', color: 'text-green-500', bg: 'bg-green-50' };
    if (value <= 180) return { status: 'High', color: 'text-yellow-500', bg: 'bg-yellow-50' };
    return { status: 'Very High', color: 'text-red-500', bg: 'bg-red-50' };
  };

  const getBPStatus = (systolic: number, diastolic: number) => {
    if (systolic < 90 || diastolic < 60) return { status: 'Low', color: 'text-blue-500', bg: 'bg-blue-50' };
    if (systolic <= 120 && diastolic <= 80) return { status: 'Normal', color: 'text-green-500', bg: 'bg-green-50' };
    if (systolic <= 140 || diastolic <= 90) return { status: 'High', color: 'text-yellow-500', bg: 'bg-yellow-50' };
    return { status: 'Very High', color: 'text-red-500', bg: 'bg-red-50' };
  };

  const chartData = healthData.dates.map((date, index) => ({
    date,
    bloodSugar: healthData.bloodSugar[index],
    weight: healthData.weight[index],
    systolic: healthData.bloodPressure[index]?.systolic,
    diastolic: healthData.bloodPressure[index]?.diastolic,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-orange-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-rose-500 to-pink-500 p-4 sm:p-6 text-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center lg:hidden"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <h1 className="text-xl lg:text-2xl">Daily Vitals</h1>
            <div className="w-10 h-10 lg:hidden" />
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm lg:max-w-md lg:mx-auto">
              <TabsTrigger value="log" className="flex items-center space-x-2 lg:text-lg lg:py-3">
                <Plus className="w-4 h-4" />
                <span>Log Vitals</span>
              </TabsTrigger>
              <TabsTrigger value="trends" className="flex items-center space-x-2 lg:text-lg lg:py-3">
                <TrendingUp className="w-4 h-4" />
                <span>View Trends</span>
              </TabsTrigger>
            </TabsList>

            {/* Log Vitals Tab */}
            <TabsContent value="log" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <form onSubmit={handleSubmit} className="lg:col-span-2 xl:col-span-2 space-y-6">
                  {/* Blood Sugar */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Card className="p-6 lg:p-8 border-l-4 border-l-red-400">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-red-100 rounded-full flex items-center justify-center">
                          <Droplets className="w-6 h-6 lg:w-7 lg:h-7 text-red-500" />
                        </div>
                        <div>
                          <Label className="text-base lg:text-lg">Blood Sugar</Label>
                          <p className="text-sm text-gray-600">mg/dL</p>
                        </div>
                      </div>
                      <Input
                        type="number"
                        placeholder="Enter blood sugar level"
                        value={formData.bloodSugar}
                        onChange={(e) => setFormData(prev => ({ ...prev, bloodSugar: e.target.value }))}
                        className="text-lg h-12 lg:h-14 lg:text-xl"
                        required
                      />
                    </Card>
                  </motion.div>

                  {/* Blood Pressure */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card className="p-6 lg:p-8 border-l-4 border-l-blue-400">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-blue-100 rounded-full flex items-center justify-center">
                          <Heart className="w-6 h-6 lg:w-7 lg:h-7 text-blue-500" />
                        </div>
                        <div>
                          <Label className="text-base lg:text-lg">Blood Pressure</Label>
                          <p className="text-sm text-gray-600">mmHg</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm text-gray-600">Systolic</Label>
                          <Input
                            type="number"
                            placeholder="120"
                            value={formData.systolic}
                            onChange={(e) => setFormData(prev => ({ ...prev, systolic: e.target.value }))}
                            className="text-lg h-12 lg:h-14 lg:text-xl mt-1"
                            required
                          />
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">Diastolic</Label>
                          <Input
                            type="number"
                            placeholder="80"
                            value={formData.diastolic}
                            onChange={(e) => setFormData(prev => ({ ...prev, diastolic: e.target.value }))}
                            className="text-lg h-12 lg:h-14 lg:text-xl mt-1"
                            required
                          />
                        </div>
                      </div>
                    </Card>
                  </motion.div>

                  {/* Weight */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card className="p-6 lg:p-8 border-l-4 border-l-green-400">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 lg:w-14 lg:h-14 bg-green-100 rounded-full flex items-center justify-center">
                          <Scale className="w-6 h-6 lg:w-7 lg:h-7 text-green-500" />
                        </div>
                        <div>
                          <Label className="text-base lg:text-lg">Weight</Label>
                          <p className="text-sm text-gray-600">kg</p>
                        </div>
                      </div>
                      <Input
                        type="number"
                        step="0.1"
                        placeholder="Enter your weight"
                        value={formData.weight}
                        onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                        className="text-lg h-12 lg:h-14 lg:text-xl"
                        required
                      />
                    </Card>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 py-4 lg:py-6 text-lg lg:text-xl shadow-lg"
                    >
                      <Save className="w-5 h-5 mr-2" />
                      Save Vitals
                    </Button>
                  </motion.div>
                </form>

                {/* Quick Stats - Desktop Sidebar */}
                <div className="hidden xl:block space-y-6">
                  <Card className="p-6">
                    <h3 className="mb-4 text-purple-800">Quick Stats</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-red-50">
                        <div className="flex items-center space-x-3">
                          <Droplets className="w-5 h-5 text-red-500" />
                          <span className="text-sm">Blood Sugar</span>
                        </div>
                        <span className="font-medium text-red-600">
                          {healthData.bloodSugar[healthData.bloodSugar.length - 1]} mg/dL
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50">
                        <div className="flex items-center space-x-3">
                          <Heart className="w-5 h-5 text-blue-500" />
                          <span className="text-sm">Blood Pressure</span>
                        </div>
                        <span className="font-medium text-blue-600">
                          {healthData.bloodPressure[healthData.bloodPressure.length - 1]?.systolic}/
                          {healthData.bloodPressure[healthData.bloodPressure.length - 1]?.diastolic}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-green-50">
                        <div className="flex items-center space-x-3">
                          <Scale className="w-5 h-5 text-green-500" />
                          <span className="text-sm">Weight</span>
                        </div>
                        <span className="font-medium text-green-600">
                          {healthData.weight[healthData.weight.length - 1]} kg
                        </span>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Trends Tab */}
            <TabsContent value="trends" className="space-y-6">
              {/* Latest Readings */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="p-6 lg:p-8 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
                  <h3 className="mb-4 flex items-center text-lg lg:text-xl">
                    <Calendar className="w-5 h-5 mr-2 text-purple-500" />
                    Latest Readings
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Blood Sugar Status */}
                    <div className="flex items-center justify-between p-4 lg:p-6 rounded-lg bg-red-50">
                      <div className="flex items-center space-x-3">
                        <Droplets className="w-6 h-6 lg:w-7 lg:h-7 text-red-500" />
                        <div>
                          <p className="font-medium lg:text-lg">Blood Sugar</p>
                          <p className="text-sm text-gray-600 lg:text-base">
                            {healthData.bloodSugar[healthData.bloodSugar.length - 1]} mg/dL
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm lg:text-base ${
                        getBloodSugarStatus(healthData.bloodSugar[healthData.bloodSugar.length - 1]).bg
                      } ${getBloodSugarStatus(healthData.bloodSugar[healthData.bloodSugar.length - 1]).color}`}>
                        {getBloodSugarStatus(healthData.bloodSugar[healthData.bloodSugar.length - 1]).status}
                      </div>
                    </div>

                    {/* Blood Pressure Status */}
                    <div className="flex items-center justify-between p-4 lg:p-6 rounded-lg bg-blue-50">
                      <div className="flex items-center space-x-3">
                        <Heart className="w-6 h-6 lg:w-7 lg:h-7 text-blue-500" />
                        <div>
                          <p className="font-medium lg:text-lg">Blood Pressure</p>
                          <p className="text-sm text-gray-600 lg:text-base">
                            {healthData.bloodPressure[healthData.bloodPressure.length - 1]?.systolic}/
                            {healthData.bloodPressure[healthData.bloodPressure.length - 1]?.diastolic} mmHg
                          </p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm lg:text-base ${
                        getBPStatus(
                          healthData.bloodPressure[healthData.bloodPressure.length - 1]?.systolic || 0,
                          healthData.bloodPressure[healthData.bloodPressure.length - 1]?.diastolic || 0
                        ).bg
                      } ${getBPStatus(
                        healthData.bloodPressure[healthData.bloodPressure.length - 1]?.systolic || 0,
                        healthData.bloodPressure[healthData.bloodPressure.length - 1]?.diastolic || 0
                      ).color}`}>
                        {getBPStatus(
                          healthData.bloodPressure[healthData.bloodPressure.length - 1]?.systolic || 0,
                          healthData.bloodPressure[healthData.bloodPressure.length - 1]?.diastolic || 0
                        ).status}
                      </div>
                    </div>

                    {/* Weight */}
                    <div className="flex items-center justify-between p-4 lg:p-6 rounded-lg bg-green-50">
                      <div className="flex items-center space-x-3">
                        <Scale className="w-6 h-6 lg:w-7 lg:h-7 text-green-500" />
                        <div>
                          <p className="font-medium lg:text-lg">Weight</p>
                          <p className="text-sm text-gray-600 lg:text-base">
                            {healthData.weight[healthData.weight.length - 1]} kg
                          </p>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-full text-sm lg:text-base bg-green-100 text-green-600">
                        Stable
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Charts */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {/* Blood Sugar Chart */}
                <Card className="p-6 lg:p-8 lg:col-span-1 xl:col-span-1">
                  <h4 className="mb-4 text-red-600 lg:text-lg">Blood Sugar Trend</h4>
                  <div className="h-48 lg:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <XAxis dataKey="date" axisLine={false} tickLine={false} className="text-xs" />
                        <YAxis hide />
                        <Line
                          type="monotone"
                          dataKey="bloodSugar"
                          stroke="#ef4444"
                          strokeWidth={3}
                          dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Blood Pressure Chart */}
                <Card className="p-6 lg:p-8 lg:col-span-1 xl:col-span-1">
                  <h4 className="mb-4 text-blue-600 lg:text-lg">Blood Pressure Trend</h4>
                  <div className="h-48 lg:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <XAxis dataKey="date" axisLine={false} tickLine={false} className="text-xs" />
                        <YAxis hide />
                        <Line
                          type="monotone"
                          dataKey="systolic"
                          stroke="#3b82f6"
                          strokeWidth={2}
                          dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="diastolic"
                          stroke="#60a5fa"
                          strokeWidth={2}
                          dot={{ fill: '#60a5fa', strokeWidth: 2, r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                {/* Weight Chart */}
                <Card className="p-6 lg:p-8 lg:col-span-2 xl:col-span-1">
                  <h4 className="mb-4 text-green-600 lg:text-lg">Weight Trend</h4>
                  <div className="h-48 lg:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="date" axisLine={false} tickLine={false} className="text-xs" />
                        <YAxis hide />
                        <Bar dataKey="weight" fill="#22c55e" radius={4} />
                      </BarChart>
                    </ResponsiveContainer>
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