import { useEffect, useState } from 'react';
import { Calendar, Filter, Search } from 'lucide-react';
import AppointmentCard from '../components/AppointmentCard';
import { appointmentsApi, Appointment } from '../services/api';

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, [filter]);

  const fetchAppointments = async () => {
    try {
      const params: { status?: string } = {};
      if (filter) params.status = filter;
      const res = await appointmentsApi.getAll(params);
      setAppointments(res.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: Appointment['status']) => {
    try {
      await appointmentsApi.update(id, { status });
      fetchAppointments();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  const filteredAppointments = appointments.filter((apt) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      apt.doctor?.name.toLowerCase().includes(query) ||
      apt.patient?.name.toLowerCase().includes(query) ||
      apt.time.includes(query)
    );
  });

  const statusFilters = ['', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-primary-400 animate-spin" />
          <span className="text-slate-300">Loading appointments...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Appointments</h1>
          <p className="text-slate-400">View and manage all appointments</p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 flex-1 min-w-64">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by doctor or patient name..."
            className="input-field bg-transparent border-0 focus:ring-0"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-400" />
          <div className="flex gap-2">
            {statusFilters.map((status) => (
              <button
                key={status || 'all'}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 text-sm rounded-lg transition-all ${
                  filter === status
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50'
                }`}
              >
                {status || 'All'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Appointments Grid */}
      {filteredAppointments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAppointments.map((appointment) => (
            <AppointmentCard
              key={appointment.id}
              appointment={appointment}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <Calendar className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No appointments found</p>
          {filter && (
            <button
              onClick={() => setFilter('')}
              className="mt-4 text-primary-400 hover:text-primary-300"
            >
              Clear filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
