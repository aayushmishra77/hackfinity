"use client";

import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock, AlertTriangle } from 'lucide-react';
import { useAppointmentStore } from '../../stores/useAppointmentStore';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';

export function TimeSlotGrid() {
  const {
    selectedDate,
    timeSlots,
    formData,
    setFormData,
    generateTimeSlots,
    setTimeSlots
  } = useAppointmentStore();

  // Generate time slots when date is selected
  useEffect(() => {
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      const slots = generateTimeSlots(selectedDate);
      setTimeSlots(dateStr, slots);
    }
  }, [selectedDate, generateTimeSlots, setTimeSlots]);

  const handleTimeSelect = (time: string) => {
    setFormData({ startTime: time });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getTimeSlotStatus = (time: string, available: boolean) => {
    if (!available) return 'occupied';
    
    // Check if it's lunch break (12:00 PM - 1:00 PM)
    const [hours] = time.split(':').map(Number);
    if (hours >= 12 && hours < 13) return 'break';
    
    // Check if it's close to end of day
    if (hours >= 16) return 'late';
    
    return 'available';
  };

  if (!selectedDate) {
    return (
      <div className="text-center py-8">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">Please select a date first</p>
      </div>
    );
  }

  const dateStr = selectedDate.toISOString().split('T')[0];
  const currentTimeSlots = timeSlots[dateStr] || [];

  if (currentTimeSlots.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-8 h-8 border-2 border-gray-300 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-500">Loading available time slots...</p>
      </div>
    );
  }

  const availableSlots = currentTimeSlots.filter(slot => slot.available);
  const occupiedSlots = currentTimeSlots.filter(slot => !slot.available);

  return (
    <div className="space-y-4">
      {/* Time Slots Header */}
      <div className="flex items-center justify-between">
        <h4 className="font-medium text-gray-900">Available Time Slots</h4>
        <Badge variant="outline" className="text-emerald-600 border-emerald-200">
          {availableSlots.length} available
        </Badge>
      </div>

      {/* No slots available message */}
      {availableSlots.length === 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            No available time slots for this date. Please select a different date.
          </AlertDescription>
        </Alert>
      )}

      {/* Time Slots Grid */}
      {availableSlots.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {currentTimeSlots.map((slot) => {
            const status = getTimeSlotStatus(slot.time, slot.available);
            const isSelected = formData.startTime === slot.time;
            
            return (
              <motion.div
                key={slot.time}
                whileHover={slot.available ? { scale: 1.02 } : {}}
                whileTap={slot.available ? { scale: 0.98 } : {}}
              >
                <Button
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  onClick={() => slot.available && handleTimeSelect(slot.time)}
                  disabled={!slot.available}
                  className={`w-full h-12 text-sm ${
                    isSelected
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500'
                      : !slot.available
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : status === 'break'
                      ? 'border-orange-200 text-orange-600 hover:bg-orange-50'
                      : status === 'late'
                      ? 'border-yellow-200 text-yellow-600 hover:bg-yellow-50'
                      : 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                  }`}
                  aria-label={`${formatTime(slot.time)} ${slot.available ? 'available' : 'occupied'}`}
                  aria-pressed={isSelected}
                >
                  <div className="text-center">
                    <div className="font-medium">
                      {formatTime(slot.time)}
                    </div>
                    {!slot.available && (
                      <div className="text-xs text-gray-400 mt-1">
                        Occupied
                      </div>
                    )}
                    {slot.available && status === 'break' && (
                      <div className="text-xs text-orange-500 mt-1">
                        Lunch
                      </div>
                    )}
                    {slot.available && status === 'late' && (
                      <div className="text-xs text-yellow-600 mt-1">
                        Late
                      </div>
                    )}
                  </div>
                </Button>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Selected Time Display */}
      {formData.startTime && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg"
        >
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-emerald-600" />
            <p className="text-sm text-emerald-800">
              <span className="font-medium">Selected Time:</span> {formatTime(formData.startTime)}
            </p>
          </div>
        </motion.div>
      )}

      {/* Legend */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap gap-4 text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 border border-emerald-200 bg-emerald-50 rounded" />
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-emerald-500 rounded" />
            <span>Selected</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-gray-200 rounded" />
            <span>Occupied</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 border border-orange-200 bg-orange-50 rounded" />
            <span>Lunch Break</span>
          </div>
        </div>
      </div>

      {/* Summary */}
      {occupiedSlots.length > 0 && (
        <div className="text-xs text-gray-500">
          <p>
            {occupiedSlots.length} time slot{occupiedSlots.length !== 1 ? 's' : ''} already booked for this date
          </p>
        </div>
      )}
    </div>
  );
}