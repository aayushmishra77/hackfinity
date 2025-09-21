"use client";

import React, { useState, useMemo } from 'react';
import { Search, User, Phone, Globe } from 'lucide-react';
import { useAppointmentStore } from '../../stores/useAppointmentStore';
import { User as UserType } from '../../types';
import { Input } from '../ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Card } from '../ui/card';

export function PatientSelector() {
  const { patients, selectedPatient, setSelectedPatient, isLoading } = useAppointmentStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return patients;
    
    const query = searchQuery.toLowerCase();
    return patients.filter(
      patient =>
        patient.name.toLowerCase().includes(query) ||
        patient.phone.includes(query) ||
        patient.email?.toLowerCase().includes(query)
    );
  }, [patients, searchQuery]);

  const handlePatientSelect = (patient: UserType) => {
    setSelectedPatient(patient);
  };

  const getLanguageFlag = (language: string) => {
    const flags: Record<string, string> = {
      hindi: '🇮🇳',
      english: '🇺🇸',
      gujarati: '🇮🇳',
      tamil: '🇮🇳',
      telugu: '🇮🇳',
      bengali: '🇮🇳',
      marathi: '🇮🇳',
      kannada: '🇮🇳',
      malayalam: '🇮🇳',
      punjabi: '🇮🇳'
    };
    return flags[language.toLowerCase()] || '🌐';
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search patients..."
            value=""
            className="pl-10"
            disabled
          />
        </div>
        
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-200 rounded-full animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-24" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          placeholder="Search patients by name, phone, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value || '')}
          className="pl-10"
          aria-label="Search patients"
        />
      </div>

      {/* Patients List */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {filteredPatients.length === 0 ? (
          <div className="text-center py-8">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">
              {searchQuery ? 'No patients found matching your search' : 'No patients available'}
            </p>
          </div>
        ) : (
          filteredPatients.map((patient) => (
            <div key={patient.id} className="transform transition-transform hover:scale-[1.02]">
              <Card
                className={`p-4 cursor-pointer transition-all border-2 ${
                  selectedPatient?.id === patient.id
                    ? 'border-emerald-500 bg-emerald-50 shadow-md'
                    : 'border-gray-200 hover:border-emerald-300 hover:shadow-sm'
                }`}
                onClick={() => handlePatientSelect(patient)}
                role="button"
                tabIndex={0}
                aria-pressed={selectedPatient?.id === patient.id}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handlePatientSelect(patient);
                  }
                }}
              >
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={patient.avatar} alt={patient.name} />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-cyan-400 text-white">
                      {patient.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900 truncate">
                        {patient.name}
                      </h4>
                      <span className="text-sm" aria-label={`Language: ${patient.language}`}>
                        {getLanguageFlag(patient.language)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Phone className="w-3 h-3" />
                        <span>{patient.phone}</span>
                      </div>
                      
                      {patient.email && (
                        <div className="flex items-center space-x-1 text-sm text-gray-500 truncate">
                          <span>•</span>
                          <span className="truncate">{patient.email}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-2">
                      <Badge 
                        variant="secondary" 
                        className="text-xs bg-blue-100 text-blue-700"
                      >
                        Patient ID: {patient.id}
                      </Badge>
                    </div>
                  </div>
                  
                  {selectedPatient?.id === patient.id && (
                    <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center animate-in zoom-in duration-200">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          ))
        )}
      </div>

      {/* Selection Summary */}
      {selectedPatient && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg animate-in slide-in-from-bottom duration-200">
          <p className="text-sm text-emerald-800">
            <span className="font-medium">Selected:</span> {selectedPatient.name}
          </p>
        </div>
      )}
    </div>
  );
}