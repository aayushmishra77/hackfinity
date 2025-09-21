import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { 
  ArrowLeft, 
  User, 
  Globe, 
  Bell, 
  Shield, 
  Phone, 
  Mail, 
  Heart,
  Moon,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  LogOut,
  Trash2,
  Download,
  Upload
} from 'lucide-react';
import type { User as UserType } from '../App';

interface SettingsProps {
  user: UserType;
  onBack: () => void;
  onLogout: () => void;
}

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', native: 'मराठी' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
];

export function Settings({ user, onBack, onLogout }: SettingsProps) {
  const [activeSection, setActiveSection] = useState('profile');
  const [userInfo, setUserInfo] = useState({
    name: user.name,
    phone: user.phone,
    role: user.role,
    language: user.language,
    medicalConditions: '',
    currentMedications: '',
    allergies: '',
    bloodType: '',
  });
  const [settings, setSettings] = useState({
    notifications: {
      push: true,
      email: false,
      sms: true,
      reminders: true,
      healthTips: true,
      sound: true,
    },
    privacy: {
      shareData: false,
      analytics: true,
      locationAccess: true,
    },
    appearance: {
      darkMode: false,
      fontSize: 'medium',
    },
    emergency: {
      contact1: '+91 9876543210',
      contact2: '+91 9876543211',
      medicalInfo: 'Type 2 Diabetes, Hypertension',
      emergencyNotes: '',
    }
  });

  const menuItems = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'privacy', label: 'Privacy', icon: Shield },
    { key: 'emergency', label: 'Emergency', icon: Phone },
    { key: 'data', label: 'Data & Storage', icon: Download },
  ];

  const updateSetting = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value,
      }
    }));
  };

  const renderProfileSection = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Personal Information</h3>
        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input 
              value={userInfo.name} 
              onChange={(e) => setUserInfo(prev => ({ ...prev, name: e.target.value }))}
              className="mt-1" 
            />
          </div>
          <div>
            <Label>Phone Number</Label>
            <Input 
              value={userInfo.phone} 
              onChange={(e) => setUserInfo(prev => ({ ...prev, phone: e.target.value }))}
              className="mt-1" 
            />
          </div>
          <div>
            <Label>Role</Label>
            <Select 
              value={userInfo.role}
              onValueChange={(value) => setUserInfo(prev => ({ ...prev, role: value as 'user' | 'health-worker' }))}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">Patient/User</SelectItem>
                <SelectItem value="health-worker">Health Worker</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Language Preference</Label>
            <Select 
              value={userInfo.language}
              onValueChange={(value) => setUserInfo(prev => ({ ...prev, language: value }))}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name} ({lang.native})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-cyan-500">
          Update Profile
        </Button>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Health Profile</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Heart className="w-5 h-5 text-emerald-600" />
              <span>Health Score</span>
            </div>
            <span className="font-semibold text-emerald-600">{user.healthScore}/100</span>
          </div>
          <div>
            <Label>Medical Conditions</Label>
            <Input 
              value={userInfo.medicalConditions}
              onChange={(e) => setUserInfo(prev => ({ ...prev, medicalConditions: e.target.value }))}
              placeholder="e.g., Diabetes, Hypertension" 
              className="mt-1" 
            />
          </div>
          <div>
            <Label>Current Medications</Label>
            <Input 
              value={userInfo.currentMedications}
              onChange={(e) => setUserInfo(prev => ({ ...prev, currentMedications: e.target.value }))}
              placeholder="List your current medications" 
              className="mt-1" 
            />
          </div>
          <div>
            <Label>Allergies</Label>
            <Input 
              value={userInfo.allergies}
              onChange={(e) => setUserInfo(prev => ({ ...prev, allergies: e.target.value }))}
              placeholder="List any allergies" 
              className="mt-1" 
            />
          </div>
          <div>
            <Label>Blood Type</Label>
            <Select 
              value={userInfo.bloodType}
              onValueChange={(value) => setUserInfo(prev => ({ ...prev, bloodType: value }))}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select blood type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A+">A+</SelectItem>
                <SelectItem value="A-">A-</SelectItem>
                <SelectItem value="B+">B+</SelectItem>
                <SelectItem value="B-">B-</SelectItem>
                <SelectItem value="AB+">AB+</SelectItem>
                <SelectItem value="AB-">AB-</SelectItem>
                <SelectItem value="O+">O+</SelectItem>
                <SelectItem value="O-">O-</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderNotificationsSection = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-blue-500" />
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-gray-600">Receive notifications on your device</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications.push}
              onCheckedChange={(checked) => updateSetting('notifications', 'push', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium">Email Notifications</p>
                <p className="text-sm text-gray-600">Get updates via email</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications.email}
              onCheckedChange={(checked) => updateSetting('notifications', 'email', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-purple-500" />
              <div>
                <p className="font-medium">SMS Notifications</p>
                <p className="text-sm text-gray-600">Important updates via SMS</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications.sms}
              onCheckedChange={(checked) => updateSetting('notifications', 'sms', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {settings.notifications.sound ? 
                <Volume2 className="w-5 h-5 text-orange-500" /> : 
                <VolumeX className="w-5 h-5 text-gray-400" />
              }
              <div>
                <p className="font-medium">Sound Alerts</p>
                <p className="text-sm text-gray-600">Play sound for notifications</p>
              </div>
            </div>
            <Switch
              checked={settings.notifications.sound}
              onCheckedChange={(checked) => updateSetting('notifications', 'sound', checked)}
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Reminder Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Medication Reminders</p>
              <p className="text-sm text-gray-600">Daily medication notifications</p>
            </div>
            <Switch
              checked={settings.notifications.reminders}
              onCheckedChange={(checked) => updateSetting('notifications', 'reminders', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Health Tips</p>
              <p className="text-sm text-gray-600">Daily wellness content</p>
            </div>
            <Switch
              checked={settings.notifications.healthTips}
              onCheckedChange={(checked) => updateSetting('notifications', 'healthTips', checked)}
            />
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPrivacySection = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Data Privacy</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-blue-500" />
              <div>
                <p className="font-medium">Share Anonymous Data</p>
                <p className="text-sm text-gray-600">Help improve healthcare research</p>
              </div>
            </div>
            <Switch
              checked={settings.privacy.shareData}
              onCheckedChange={(checked) => updateSetting('privacy', 'shareData', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Eye className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium">Usage Analytics</p>
                <p className="text-sm text-gray-600">Improve app performance</p>
              </div>
            </div>
            <Switch
              checked={settings.privacy.analytics}
              onCheckedChange={(checked) => updateSetting('privacy', 'analytics', checked)}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-purple-500" />
              <div>
                <p className="font-medium">Location Access</p>
                <p className="text-sm text-gray-600">Find nearby health workers</p>
              </div>
            </div>
            <Switch
              checked={settings.privacy.locationAccess}
              onCheckedChange={(checked) => updateSetting('privacy', 'locationAccess', checked)}
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Account Security</h3>
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Eye className="w-4 h-4 mr-2" />
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Phone className="w-4 h-4 mr-2" />
            Two-Factor Authentication
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Download className="w-4 h-4 mr-2" />
            Download My Data
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderEmergencySection = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Emergency Contacts</h3>
        <div className="space-y-4">
          <div>
            <Label>Primary Contact</Label>
            <Input
              value={settings.emergency.contact1}
              onChange={(e) => updateSetting('emergency', 'contact1', e.target.value)}
              className="mt-1"
            />
          </div>
          <div>
            <Label>Secondary Contact</Label>
            <Input
              value={settings.emergency.contact2}
              onChange={(e) => updateSetting('emergency', 'contact2', e.target.value)}
              className="mt-1"
            />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4">Medical Information</h3>
        <div className="space-y-4">
          <div>
            <Label>Medical Conditions</Label>
            <Input
              value={settings.emergency.medicalInfo}
              onChange={(e) => updateSetting('emergency', 'medicalInfo', e.target.value)}
              placeholder="List your medical conditions"
              className="mt-1"
            />
          </div>
          <div>
            <Label>Emergency Medical Notes</Label>
            <Input 
              value={settings.emergency.emergencyNotes}
              onChange={(e) => updateSetting('emergency', 'emergencyNotes', e.target.value)}
              placeholder="Additional emergency medical information" 
              className="mt-1" 
            />
          </div>
        </div>
        <Button className="w-full mt-6 bg-red-500 hover:bg-red-600">
          Update Emergency Info
        </Button>
      </Card>
    </div>
  );

  const renderDataSection = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="mb-4">Data Management</h3>
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start">
            <Download className="w-4 h-4 mr-2" />
            Export Health Data
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Upload className="w-4 h-4 mr-2" />
            Import Health Records
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Heart className="w-4 h-4 mr-2" />
            Sync with Health Apps
          </Button>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="mb-4 text-red-600">Danger Zone</h3>
        <div className="space-y-3">
          <Button variant="outline" className="w-full justify-start border-red-200 text-red-600 hover:bg-red-50">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All Health Data
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start border-red-200 text-red-600 hover:bg-red-50"
            onClick={onLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Delete Account
          </Button>
        </div>
      </Card>
    </div>
  );

  const sections = {
    profile: renderProfileSection,
    notifications: renderNotificationsSection,
    privacy: renderPrivacySection,
    emergency: renderEmergencySection,
    data: renderDataSection,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-blue-50 to-indigo-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-gray-700 to-indigo-600 p-6 text-white"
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
          <h1>Settings</h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onLogout}
            className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center"
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>

      <div className="p-6">
        {/* Menu Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-2 mb-6">
            <div className="grid grid-cols-2 gap-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.key}
                    variant={activeSection === item.key ? 'default' : 'ghost'}
                    className={`flex items-center space-x-2 h-12 ${
                      activeSection === item.key 
                        ? 'bg-gradient-to-r from-gray-600 to-indigo-600 text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    onClick={() => setActiveSection(item.key)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {sections[activeSection as keyof typeof sections]()}
        </motion.div>
      </div>
    </div>
  );
}