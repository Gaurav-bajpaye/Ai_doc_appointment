import axios from 'axios';

const API_BASE_URL = import.meta.env.PROD 
  ? '/api' 
  : 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email?: string;
  phone?: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
  timeSlots?: TimeSlot[];
  _count?: {
    appointments: number;
  };
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  whatsappId?: string;
  email?: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    appointments: number;
  };
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  date: string;
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'RESCHEDULED';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  doctor?: Doctor;
  patient?: Patient;
}

export interface TimeSlot {
  id: string;
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface Analytics {
  totalDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  todayAppointments: number;
  pendingAppointments: number;
  appointmentsByStatus: Record<string, number>;
}

// API Functions
export const doctorsApi = {
  getAll: () => api.get<Doctor[]>('/doctors'),
  getById: (id: string) => api.get<Doctor>(`/doctors/${id}`),
  create: (data: Partial<Doctor>) => api.post<Doctor>('/doctors', data),
  update: (id: string, data: Partial<Doctor>) => api.put<Doctor>(`/doctors/${id}`, data),
  delete: (id: string) => api.delete(`/doctors/${id}`),
};

export const appointmentsApi = {
  getAll: (params?: { status?: string; doctorId?: string; date?: string }) => 
    api.get<Appointment[]>('/appointments', { params }),
  getById: (id: string) => api.get<Appointment>(`/appointments/${id}`),
  create: (data: Partial<Appointment>) => api.post<Appointment>('/appointments', data),
  update: (id: string, data: Partial<Appointment>) => api.put<Appointment>(`/appointments/${id}`, data),
  delete: (id: string) => api.delete(`/appointments/${id}`),
};

export const patientsApi = {
  getAll: () => api.get<Patient[]>('/patients'),
};

export const analyticsApi = {
  get: () => api.get<Analytics>('/analytics'),
};

// Chat test API
export const chatApi = {
  sendMessage: (from: string, message: string) => 
    api.post<{ from: string; message: string; response: string }>('/webhook/test', { from, message }),
};
