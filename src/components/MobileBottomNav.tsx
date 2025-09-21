import React from 'react';
import { Button } from './ui/button';
import { Heart, MessageCircle, Calendar, Settings, Sparkles } from 'lucide-react';
import type { Screen } from '../App';

interface MobileBottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

const navItems = [
  { key: 'dashboard', label: 'Home', icon: Heart },
  { key: 'vitals', label: 'Vitals', icon: Heart },
  { key: 'health-worker', label: 'Connect', icon: MessageCircle },
  { key: 'avatar', label: 'Avatar', icon: Sparkles },
  { key: 'reminders', label: 'Schedule', icon: Calendar },
];

export function MobileBottomNav({ currentScreen, onNavigate }: MobileBottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-2 lg:hidden z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.key;
          
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key as Screen)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                isActive 
                  ? 'text-emerald-600' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                isActive ? 'bg-emerald-100' : ''
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}