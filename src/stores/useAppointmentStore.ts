import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { User, Appointment, TimeSlot, AppointmentFormData, ApiResponse } from '../types';

interface AppointmentState {
  // Data
  appointments: Appointment[];
  patients: User[];
  timeSlots: Record<string, TimeSlot[]>; // date -> time slots
  selectedDate: Date | null;
  selectedPatient: User | null;
  
  // UI State
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  isModalOpen: boolean;
  
  // Form data
  formData: Partial<AppointmentFormData>;
  
  // Actions
  setAppointments: (appointments: Appointment[]) => void;
  addAppointment: (appointment: Appointment) => void;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;
  
  setPatients: (patients: User[]) => void;
  setSelectedPatient: (patient: User | null) => void;
  
  setSelectedDate: (date: Date | null) => void;
  setTimeSlots: (date: string, slots: TimeSlot[]) => void;
  generateTimeSlots: (date: Date) => TimeSlot[];
  
  setFormData: (data: Partial<AppointmentFormData>) => void;
  resetForm: () => void;
  
  setModalOpen: (open: boolean) => void;
  setError: (error: string | null) => void;
  setLoading: (loading: boolean) => void;
  setSubmitting: (submitting: boolean) => void;
  
  // API actions
  loadPatients: () => Promise<void>;
  loadAppointments: (date?: Date) => Promise<void>;
  createAppointment: (data: AppointmentFormData) => Promise<ApiResponse<Appointment>>;
  checkTimeSlotConflict: (date: Date, startTime: string, duration: number) => boolean;
}

// Mock data generators
const generateMockPatients = (): User[] => [
  {
    id: '1',
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    phone: '+91-9876543210',
    email: 'rajesh@example.com',
    language: 'hindi'
  },
  {
    id: '2',
    name: 'Priya Patel',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    phone: '+91-9876543211',
    email: 'priya@example.com',
    language: 'gujarati'
  },
  {
    id: '3',
    name: 'Arjun Singh',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    phone: '+91-9876543212',
    email: 'arjun@example.com',
    language: 'hindi'
  },
  {
    id: '4',
    name: 'Meera Reddy',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    phone: '+91-9876543213',
    email: 'meera@example.com',
    language: 'telugu'
  },
  {
    id: '5',
    name: 'Vikram Gupta',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    role: 'user',
    phone: '+91-9876543214',
    email: 'vikram@example.com',
    language: 'hindi'
  }
];

const generateMockAppointments = (): Appointment[] => {
  const patients = generateMockPatients();
  const healthWorker: User = {
    id: 'hw1',
    name: 'Dr. Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    role: 'health-worker',
    phone: '+91-9876543200',
    email: 'dr.priya@healthbridge.com',
    language: 'hindi'
  };

  return [
    {
      id: '1',
      patientId: patients[0].id,
      healthWorkerId: healthWorker.id,
      patient: patients[0],
      healthWorker,
      date: new Date(),
      startTime: '09:00',
      endTime: '09:30',
      duration: 30,
      reason: 'Regular checkup',
      status: 'scheduled',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      patientId: patients[1].id,
      healthWorkerId: healthWorker.id,
      patient: patients[1],
      healthWorker,
      date: new Date(),
      startTime: '10:00',
      endTime: '10:30',
      duration: 30,
      reason: 'Follow-up consultation',
      status: 'scheduled',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];
};

export const useAppointmentStore = create<AppointmentState>()(
  devtools(
    (set, get) => ({
      // Initial state
      appointments: [],
      patients: [],
      timeSlots: {},
      selectedDate: null,
      selectedPatient: null,
      isLoading: false,
      isSubmitting: false,
      error: null,
      isModalOpen: false,
      formData: {},

      // Basic setters
      setAppointments: (appointments) => set({ appointments }),
      
      addAppointment: (appointment) =>
        set((state) => ({
          appointments: [...state.appointments, appointment]
        })),
      
      updateAppointment: (id, updates) =>
        set((state) => ({
          appointments: state.appointments.map((apt) =>
            apt.id === id ? { ...apt, ...updates } : apt
          )
        })),
      
      deleteAppointment: (id) =>
        set((state) => ({
          appointments: state.appointments.filter((apt) => apt.id !== id)
        })),

      setPatients: (patients) => set({ patients }),
      setSelectedPatient: (patient) => set({ selectedPatient: patient }),
      
      setSelectedDate: (date) => set({ selectedDate: date }),
      
      setTimeSlots: (date, slots) =>
        set((state) => ({
          timeSlots: { ...state.timeSlots, [date]: slots }
        })),
      
      generateTimeSlots: (date: Date): TimeSlot[] => {
        const { appointments } = get();
        const dateStr = date.toISOString().split('T')[0];
        const dayAppointments = appointments.filter(apt => 
          apt.date.toISOString().split('T')[0] === dateStr
        );
        
        const slots: TimeSlot[] = [];
        const startHour = 9; // 9 AM
        const endHour = 17; // 5 PM
        const slotDuration = 30; // 30 minutes
        
        for (let hour = startHour; hour < endHour; hour++) {
          for (let minutes = 0; minutes < 60; minutes += slotDuration) {
            const timeStr = `${hour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
            const conflictingAppointment = dayAppointments.find(apt => 
              apt.startTime <= timeStr && apt.endTime > timeStr
            );
            
            slots.push({
              time: timeStr,
              available: !conflictingAppointment,
              appointmentId: conflictingAppointment?.id
            });
          }
        }
        
        return slots;
      },
      
      setFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data }
        })),
      
      resetForm: () =>
        set({
          formData: {},
          selectedPatient: null,
          selectedDate: null,
          error: null
        }),
      
      setModalOpen: (open) => set({ isModalOpen: open }),
      setError: (error) => set({ error }),
      setLoading: (loading) => set({ isLoading: loading }),
      setSubmitting: (submitting) => set({ isSubmitting: submitting }),

      // API actions
      loadPatients: async () => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const patients = generateMockPatients();
          set({ patients, isLoading: false });
        } catch (error) {
          set({ 
            error: 'Failed to load patients', 
            isLoading: false 
          });
        }
      },
      
      loadAppointments: async (date?: Date) => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500));
          
          const appointments = generateMockAppointments();
          set({ appointments, isLoading: false });
          
          // Generate time slots for the selected date
          if (date) {
            const slots = get().generateTimeSlots(date);
            const dateStr = date.toISOString().split('T')[0];
            get().setTimeSlots(dateStr, slots);
          }
        } catch (error) {
          set({ 
            error: 'Failed to load appointments', 
            isLoading: false 
          });
        }
      },
      
      createAppointment: async (data: AppointmentFormData): Promise<ApiResponse<Appointment>> => {
        set({ isSubmitting: true, error: null });
        
        try {
          // Validate required fields
          if (!data.patientId || !data.date || !data.startTime) {
            throw new Error('Missing required fields');
          }
          
          // Check for conflicts
          const hasConflict = get().checkTimeSlotConflict(
            data.date, 
            data.startTime, 
            data.duration || 30
          );
          
          if (hasConflict) {
            throw new Error('Time slot conflict detected');
          }
          
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const { patients } = get();
          const patient = patients.find(p => p.id === data.patientId);
          
          if (!patient) {
            throw new Error('Patient not found');
          }
          
          // Calculate end time
          const [hours, minutes] = data.startTime.split(':').map(Number);
          const startMinutes = hours * 60 + minutes;
          const endMinutes = startMinutes + (data.duration || 30);
          const endHours = Math.floor(endMinutes / 60);
          const endMins = endMinutes % 60;
          const endTime = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;
          
          const newAppointment: Appointment = {
            id: Date.now().toString(),
            patientId: data.patientId,
            healthWorkerId: 'hw1', // Current health worker
            patient,
            healthWorker: {
              id: 'hw1',
              name: 'Dr. Priya Sharma',
              avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
              role: 'health-worker',
              phone: '+91-9876543200',
              email: 'dr.priya@healthbridge.com',
              language: 'hindi'
            },
            date: data.date,
            startTime: data.startTime,
            endTime,
            duration: data.duration || 30,
            reason: data.reason,
            status: 'scheduled',
            createdAt: new Date(),
            updatedAt: new Date()
          };
          
          // Add to store
          get().addAppointment(newAppointment);
          
          // Update time slots
          const dateStr = data.date.toISOString().split('T')[0];
          const updatedSlots = get().generateTimeSlots(data.date);
          get().setTimeSlots(dateStr, updatedSlots);
          
          set({ isSubmitting: false });
          
          return {
            success: true,
            data: newAppointment,
            message: 'Appointment created successfully'
          };
          
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to create appointment';
          set({ 
            error: errorMessage, 
            isSubmitting: false 
          });
          
          return {
            success: false,
            error: errorMessage
          };
        }
      },
      
      checkTimeSlotConflict: (date: Date, startTime: string, duration: number): boolean => {
        const { appointments } = get();
        const dateStr = date.toISOString().split('T')[0];
        
        const [hours, minutes] = startTime.split(':').map(Number);
        const startMinutes = hours * 60 + minutes;
        const endMinutes = startMinutes + duration;
        
        return appointments.some(apt => {
          if (apt.date.toISOString().split('T')[0] !== dateStr) return false;
          
          const [aptStartHours, aptStartMins] = apt.startTime.split(':').map(Number);
          const [aptEndHours, aptEndMins] = apt.endTime.split(':').map(Number);
          
          const aptStartMinutes = aptStartHours * 60 + aptStartMins;
          const aptEndMinutes = aptEndHours * 60 + aptEndMins;
          
          // Check for overlap
          return (startMinutes < aptEndMinutes && endMinutes > aptStartMinutes);
        });
      }
    }),
    {
      name: 'appointment-store'
    }
  )
);