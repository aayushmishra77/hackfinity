"use client";

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppointmentStore } from '../../stores/useAppointmentStore';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

export function DateTimePicker() {
  const { selectedDate, setSelectedDate, loadAppointments } = useAppointmentStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const today = new Date();
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3); // Allow booking up to 3 months ahead

  // Get days in month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const isDateDisabled = (date: Date | null) => {
    if (!date) return true;
    
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const maxDateOnly = new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate());
    
    // Disable past dates and dates beyond 3 months
    if (dateOnly < todayOnly || dateOnly > maxDateOnly) {
      return true;
    }
    
    // Disable Sundays (assuming clinic is closed)
    if (date.getDay() === 0) {
      return true;
    }
    
    return false;
  };

  const handleDateSelect = async (date: Date) => {
    if (isDateDisabled(date)) return;
    
    setSelectedDate(date);
    // Load appointments for the selected date to update time slots
    await loadAppointments(date);
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

  const isSameDate = (date1: Date | null, date2: Date | null) => {
    if (!date1 || !date2) return false;
    return date1.toDateString() === date2.toDateString();
  };

  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-IN', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const formatSelectedDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const days = getDaysInMonth(currentMonth);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Check if we can navigate to previous/next month
  const canGoPrevious = currentMonth > today;
  const canGoNext = currentMonth < maxDate;

  return (
    <div className="space-y-4">
      <Card className="p-4">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePreviousMonth}
            disabled={!canGoPrevious}
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <h3 className="font-semibold text-gray-900">
            {formatMonthYear(currentMonth)}
          </h3>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNextMonth}
            disabled={!canGoNext}
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="p-2 text-center text-sm font-medium text-gray-500"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => (
            <motion.div
              key={index}
              whileHover={day && !isDateDisabled(day) ? { scale: 1.05 } : {}}
              whileTap={day && !isDateDisabled(day) ? { scale: 0.95 } : {}}
            >
              {day ? (
                <Button
                  variant={isSameDate(day, selectedDate) ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleDateSelect(day)}
                  disabled={isDateDisabled(day)}
                  className={`w-full h-10 p-0 ${
                    isSameDate(day, selectedDate)
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                      : isDateDisabled(day)
                      ? 'text-gray-300 cursor-not-allowed'
                      : isSameDate(day, today)
                      ? 'border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50'
                      : 'hover:bg-gray-50'
                  }`}
                  aria-label={`Select ${day.toLocaleDateString('en-IN')}`}
                  aria-pressed={isSameDate(day, selectedDate)}
                >
                  {day.getDate()}
                </Button>
              ) : (
                <div className="w-full h-10" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 border-2 border-emerald-500 rounded" />
              <span>Today</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-emerald-500 rounded" />
              <span>Selected</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-300 rounded" />
              <span>Unavailable</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Selected Date Display */}
      {selectedDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-4 h-4 text-emerald-600" />
            <p className="text-sm text-emerald-800">
              <span className="font-medium">Selected Date:</span> {formatSelectedDate(selectedDate)}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}