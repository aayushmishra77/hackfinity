export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'user' | 'health-worker';
  phone: string;
  email?: string;
  language: string;
  isOnline?: boolean;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  alt?: string;
  duration?: number; // for videos in seconds
}

export interface Story {
  id: string;
  user: User;
  media: MediaItem[];
  timestamp: Date;
  viewCount: number;
  isViewed?: boolean;
}

export interface Post {
  id: string;
  user: User;
  content?: string;
  media: MediaItem[];
  timestamp: Date;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  tags?: string[];
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  timestamp: Date;
  likes: number;
  isLiked?: boolean;
}

export interface Appointment {
  id: string;
  patientId: string;
  healthWorkerId: string;
  patient: User;
  healthWorker: User;
  date: Date;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  reason?: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}

export interface AppointmentFormData {
  patientId: string;
  date: Date;
  startTime: string;
  duration: number;
  reason?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface StoryViewState {
  currentStoryIndex: number;
  currentMediaIndex: number;
  isPlaying: boolean;
  progress: number;
}