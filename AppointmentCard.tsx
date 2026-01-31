import { Appointment } from '../services/api';
import { Clock, User, Stethoscope } from 'lucide-react';

interface AppointmentCardProps {
  appointment: Appointment;
  onStatusChange?: (id: string, status: Appointment['status']) => void;
}

const statusColors: Record<Appointment['status'], string> = {
  PENDING: 'badge-pending',
  CONFIRMED: 'badge-confirmed',
  CANCELLED: 'badge-cancelled',
  COMPLETED: 'badge-completed',
  RESCHEDULED: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
};

export default function AppointmentCard({ appointment, onStatusChange }: AppointmentCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="glass-card p-5 hover:border-primary-500/30 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Stethoscope className="w-6 h-6 text-primary-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">
              {appointment.doctor?.name || 'Unknown Doctor'}
            </h3>
            <p className="text-sm text-slate-400">
              {appointment.doctor?.specialty}
            </p>
          </div>
        </div>
        <span className={`badge ${statusColors[appointment.status]}`}>
          {appointment.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <User className="w-4 h-4 text-slate-400" />
          <span>{appointment.patient?.name || 'Unknown Patient'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Clock className="w-4 h-4 text-slate-400" />
          <span>{formatDate(appointment.date)} at {appointment.time}</span>
        </div>
      </div>

      {appointment.notes && (
        <p className="text-sm text-slate-400 italic mb-4">
          "{appointment.notes}"
        </p>
      )}

      {onStatusChange && appointment.status !== 'COMPLETED' && appointment.status !== 'CANCELLED' && (
        <div className="flex gap-2 pt-3 border-t border-slate-700/50">
          {appointment.status === 'PENDING' && (
            <button
              onClick={() => onStatusChange(appointment.id, 'CONFIRMED')}
              className="btn-primary text-sm py-2 flex-1"
            >
              Confirm
            </button>
          )}
          <button
            onClick={() => onStatusChange(appointment.id, 'COMPLETED')}
            className="btn-secondary text-sm py-2 flex-1"
          >
            Complete
          </button>
          <button
            onClick={() => onStatusChange(appointment.id, 'CANCELLED')}
            className="btn-danger text-sm py-2"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
