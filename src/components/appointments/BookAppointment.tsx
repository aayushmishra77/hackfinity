"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, FileText, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';
import { useAppointmentStore } from '../../stores/useAppointmentStore';
import { AppointmentFormData } from '../../types';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';
import { PatientSelector } from './PatientSelector';
import { DateTimePicker } from './DateTimePicker';
import { TimeSlotGrid } from './TimeSlotGrid';
import { toast } from 'sonner@2.0.3';

interface BookAppointmentProps {
  user: any;
  onBack: () => void;
}

export function BookAppointment({ user, onBack }: BookAppointmentProps) {
  const {
    patients,
    selectedPatient,
    selectedDate,
    timeSlots,
    formData,
    isSubmitting,
    error,
    loadPatients,
    createAppointment,
    setFormData,
    resetForm,
    checkTimeSlotConflict
  } = useAppointmentStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Load initial data
  useEffect(() => {
    if (patients.length === 0) {
      loadPatients();
    }
  }, [patients.length, loadPatients]);

  // Reset form when component mounts
  useEffect(() => {
    resetForm();
    setCurrentStep(1);
    setValidationErrors({});
  }, [resetForm]);

  const validateStep = (step: number): boolean => {
    const errors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!selectedPatient) {
          errors.patient = 'Please select a patient';
        }
        break;
      case 2:
        if (!selectedDate) {
          errors.date = 'Please select a date';
        }
        if (!formData.startTime) {
          errors.time = 'Please select a time slot';
        } else if (selectedDate && checkTimeSlotConflict(selectedDate, formData.startTime, formData.duration || 30)) {
          errors.time = 'This time slot conflicts with an existing appointment';
        }
        if (!formData.duration || formData.duration < 15) {
          errors.duration = 'Duration must be at least 15 minutes';
        }
        break;
      case 3:
        // Optional step - no validation required
        break;
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(3, prev + 1));
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep) || !selectedPatient || !selectedDate || !formData.startTime) {
      return;
    }

    const appointmentData: AppointmentFormData = {
      patientId: selectedPatient.id,
      date: selectedDate,
      startTime: formData.startTime,
      duration: formData.duration || 30,
      reason: formData.reason
    };

    try {
      const result = await createAppointment(appointmentData);
      
      if (result.success) {
        toast.success('Appointment booked successfully!');
        onBack();
      } else {
        toast.error(result.error || 'Failed to book appointment');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <User className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900">Select Patient</h3>
              <p className="text-gray-500">Choose the patient for this appointment</p>
            </div>
            
            <PatientSelector />
            
            {validationErrors.patient && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {validationErrors.patient}
                </AlertDescription>
              </Alert>
            )}
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <Calendar className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900">Date & Time</h3>
              <p className="text-gray-500">Pick a convenient date and time</p>
            </div>
            
            <DateTimePicker />
            
            {selectedDate && (
              <TimeSlotGrid />
            )}
            
            <div className="space-y-4">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <div className="grid grid-cols-4 gap-2">
                {[15, 30, 45, 60].map((duration) => (
                  <Button
                    key={duration}
                    variant={formData.duration === duration ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFormData({ duration })}
                    className={formData.duration === duration 
                      ? "bg-emerald-500 hover:bg-emerald-600" 
                      : "border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                    }
                  >
                    {duration}m
                  </Button>
                ))}
              </div>
            </div>
            
            {(validationErrors.date || validationErrors.time || validationErrors.duration) && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {validationErrors.date || validationErrors.time || validationErrors.duration}
                </AlertDescription>
              </Alert>
            )}
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center">
              <FileText className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900">Additional Details</h3>
              <p className="text-gray-500">Add notes or reason for the appointment</p>
            </div>
            
            <div className="space-y-4">
              <Label htmlFor="reason">Reason for Visit (Optional)</Label>
              <Textarea
                id="reason"
                placeholder="e.g., Regular checkup, follow-up consultation, symptoms discussion..."
                value={formData.reason || ''}
                onChange={(e) => setFormData({ reason: e.target.value || '' })}
                className="resize-none"
                rows={4}
              />
            </div>
            
            {/* Summary */}
            <Card className="bg-emerald-50 border-emerald-200">
              <CardHeader className="pb-3">
                <CardTitle className="text-emerald-800 text-base">Appointment Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Patient:</span>
                  <span className="font-medium">{selectedPatient?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium">
                    {selectedDate?.toLocaleDateString('en-IN', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time:</span>
                  <span className="font-medium">{formData.startTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{formData.duration} minutes</span>
                </div>
                {formData.reason && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Reason:</span>
                    <span className="font-medium">{formData.reason}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-gray-600 hover:text-emerald-600"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">📅</span>
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">Book Appointment</h1>
              <p className="text-xs text-gray-500">Schedule a consultation with patients</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 pb-20 lg:pb-8">
        <Card className="overflow-hidden">
          {/* Progress Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center mt-2 space-x-2">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className={`flex-1 h-2 rounded-full ${
                    step <= currentStep
                      ? 'bg-emerald-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Step {currentStep} of 3
            </p>
          </div>

          {/* Step Content */}
          <div className="p-6">
            {error && (
              <Alert className="mb-6 border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {error}
                </AlertDescription>
              </Alert>
            )}

            <AnimatePresence mode="wait">
              {renderStepContent()}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
            <div className="flex space-x-2">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handlePrevious}
                  disabled={isSubmitting}
                >
                  Previous
                </Button>
              )}
            </div>
            
            <div className="flex space-x-2">
              {currentStep < 3 ? (
                <Button
                  onClick={handleNext}
                  disabled={isSubmitting}
                  className="bg-emerald-500 hover:bg-emerald-600"
                >
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-emerald-500 hover:bg-emerald-600"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Book Appointment
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}