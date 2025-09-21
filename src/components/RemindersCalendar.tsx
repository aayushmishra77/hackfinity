import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Calendar } from './ui/calendar';
import { Badge } from './ui/badge';
import { ArrowLeft, Plus, Bell, Pill, Stethoscope, Dumbbell, Calendar as CalendarIcon, Clock, Edit, Trash2 } from 'lucide-react';

interface RemindersCalendarProps {
  onBack: () => void;
}

const reminderTypes = [
  { value: 'medication', label: 'Medication', icon: Pill, color: 'bg-red-100 text-red-700' },
  { value: 'appointment', label: 'Doctor Visit', icon: Stethoscope, color: 'bg-blue-100 text-blue-700' },
  { value: 'exercise', label: 'Exercise', icon: Dumbbell, color: 'bg-green-100 text-green-700' },
  { value: 'vitals', label: 'Check Vitals', icon: Bell, color: 'bg-purple-100 text-purple-700' },
];

const initialReminders = [
  {
    id: 1,
    title: 'Morning Medication',
    type: 'medication',
    time: '08:00',
    date: new Date(2024, 8, 22),
    description: 'Metformin 500mg',
    completed: false,
    recurring: 'daily',
  },
  {
    id: 2,
    title: 'Evening Walk',
    type: 'exercise',
    time: '18:00',
    date: new Date(2024, 8, 22),
    description: '30 minutes brisk walking',
    completed: true,
    recurring: 'daily',
  },
  {
    id: 3,
    title: 'Blood Sugar Check',
    type: 'vitals',
    time: '14:00',
    date: new Date(2024, 8, 22),
    description: 'Post-lunch glucose reading',
    completed: false,
    recurring: 'daily',
  },
  {
    id: 4,
    title: 'Dr. Sharma Appointment',
    type: 'appointment',
    time: '10:00',
    date: new Date(2024, 8, 25),
    description: 'Monthly diabetes checkup',
    completed: false,
    recurring: 'none',
  },
  {
    id: 5,
    title: 'Blood Pressure Medication',
    type: 'medication',
    time: '20:00',
    date: new Date(2024, 8, 22),
    description: 'Amlodipine 5mg',
    completed: false,
    recurring: 'daily',
  },
];

export function RemindersCalendar({ onBack }: RemindersCalendarProps) {
  const [reminders, setReminders] = useState(initialReminders);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    type: 'medication',
    time: '09:00',
    description: '',
    recurring: 'daily',
  });

  const todaysReminders = reminders.filter(reminder => 
    reminder.date.toDateString() === new Date().toDateString()
  );

  const selectedDateReminders = reminders.filter(reminder => 
    reminder.date.toDateString() === selectedDate.toDateString()
  );

  const handleAddReminder = () => {
    const reminder = {
      id: Date.now(),
      ...newReminder,
      date: selectedDate,
      completed: false,
    };
    setReminders(prev => [...prev, reminder]);
    setNewReminder({
      title: '',
      type: 'medication',
      time: '09:00',
      description: '',
      recurring: 'daily',
    });
    setShowAddDialog(false);
  };

  const toggleReminder = (id: number) => {
    setReminders(prev => 
      prev.map(reminder => 
        reminder.id === id ? { ...reminder, completed: !reminder.completed } : reminder
      )
    );
  };

  const deleteReminder = (id: number) => {
    setReminders(prev => prev.filter(reminder => reminder.id !== id));
  };

  const getReminderIcon = (type: string) => {
    const reminderType = reminderTypes.find(t => t.value === type);
    const Icon = reminderType?.icon || Bell;
    return <Icon className="w-4 h-4" />;
  };

  const getReminderColor = (type: string) => {
    const reminderType = reminderTypes.find(t => t.value === type);
    return reminderType?.color || 'bg-gray-100 text-gray-700';
  };

  const upcomingReminders = reminders
    .filter(reminder => !reminder.completed && reminder.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime() || a.time.localeCompare(b.time))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-indigo-50 to-blue-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-indigo-500 p-6 text-white"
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
          <h1>Reminders & Calendar</h1>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
              >
                <Plus className="w-5 h-5" />
              </motion.button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle>Add New Reminder</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Title</Label>
                  <Input
                    value={newReminder.title}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Reminder title"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Type</Label>
                  <Select value={newReminder.type} onValueChange={(value) => setNewReminder(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reminderTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center space-x-2">
                              <Icon className="w-4 h-4" />
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Time</Label>
                  <Input
                    type="time"
                    value={newReminder.time}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, time: e.target.value }))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Description</Label>
                  <Input
                    value={newReminder.description}
                    onChange={(e) => setNewReminder(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Additional details"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label>Recurring</Label>
                  <Select value={newReminder.recurring} onValueChange={(value) => setNewReminder(prev => ({ ...prev, recurring: value }))}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">One time</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddReminder} className="w-full">
                  Add Reminder
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>

      <div className="p-6 space-y-6">
        {/* Today's Quick Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
            <h3 className="mb-4 text-purple-800">Today's Schedule</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  {todaysReminders.length}
                </div>
                <p className="text-sm text-purple-700">Total</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {todaysReminders.filter(r => r.completed).length}
                </div>
                <p className="text-sm text-green-700">Done</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {todaysReminders.filter(r => !r.completed).length}
                </div>
                <p className="text-sm text-orange-700">Pending</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Upcoming Reminders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-6">
            <h3 className="mb-4">Next Up</h3>
            <div className="space-y-3">
              {upcomingReminders.map((reminder, index) => (
                <motion.div
                  key={reminder.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`flex items-center space-x-3 p-3 rounded-lg border ${
                    reminder.completed ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'
                  }`}
                >
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleReminder(reminder.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      reminder.completed 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-gray-300 hover:border-purple-400'
                    }`}
                  >
                    {reminder.completed && <div className="w-2 h-2 bg-white rounded-full" />}
                  </motion.button>

                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getReminderColor(reminder.type)}`}>
                    {getReminderIcon(reminder.type)}
                  </div>

                  <div className="flex-1">
                    <p className={`font-medium ${reminder.completed ? 'line-through text-gray-500' : ''}`}>
                      {reminder.title}
                    </p>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{reminder.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <CalendarIcon className="w-3 h-3" />
                        <span>{reminder.date.toLocaleDateString()}</span>
                      </div>
                    </div>
                    {reminder.description && (
                      <p className="text-sm text-gray-500 mt-1">{reminder.description}</p>
                    )}
                  </div>

                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => deleteReminder(reminder.id)}>
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </motion.div>
              ))}
              
              {upcomingReminders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No upcoming reminders</p>
                  <Button 
                    variant="outline" 
                    className="mt-3"
                    onClick={() => setShowAddDialog(true)}
                  >
                    Add Your First Reminder
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6">
            <h3 className="mb-4">Calendar</h3>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-md border"
            />
            
            {/* Selected Date Reminders */}
            {selectedDateReminders.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <h4 className="mb-3 text-sm font-medium text-gray-700">
                  {selectedDate.toLocaleDateString()} Reminders
                </h4>
                <div className="space-y-2">
                  {selectedDateReminders.map((reminder) => (
                    <div key={reminder.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${getReminderColor(reminder.type)}`}>
                        {getReminderIcon(reminder.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{reminder.title}</p>
                        <p className="text-xs text-gray-600">{reminder.time}</p>
                      </div>
                      <Badge className={`text-xs ${reminder.completed ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                        {reminder.completed ? 'Done' : 'Pending'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}