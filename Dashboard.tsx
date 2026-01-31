import { useEffect, useState } from 'react';
import { Calendar, Users, Stethoscope, Clock, TrendingUp, Activity } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import AppointmentCard from '../components/AppointmentCard';
import { analyticsApi, appointmentsApi, Analytics, Appointment } from '../services/api';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, appointmentsRes] = await Promise.all([
        analyticsApi.get(),
        appointmentsApi.getAll(),
      ]);
      setAnalytics(analyticsRes.data);
      setRecentAppointments(appointmentsRes.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: Appointment['status']) => {
    try {
      await appointmentsApi.update(id, { status });
      fetchData();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Activity className="w-6 h-6 text-primary-400 animate-spin" />
          <span className="text-slate-300">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-slate-400">Today</p>
          <p className="text-lg font-semibold text-white">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Doctors"
          value={analytics?.totalDoctors || 0}
          icon={<Stethoscope className="w-5 h-5 text-primary-400" />}
          gradient="bg-primary-500/20"
        />
        <StatsCard
          title="Total Patients"
          value={analytics?.totalPatients || 0}
          icon={<Users className="w-5 h-5 text-green-400" />}
          gradient="bg-green-500/20"
        />
        <StatsCard
          title="Today's Appointments"
          value={analytics?.todayAppointments || 0}
          icon={<Calendar className="w-5 h-5 text-accent-400" />}
          gradient="bg-accent-500/20"
        />
        <StatsCard
          title="Pending"
          value={analytics?.pendingAppointments || 0}
          icon={<Clock className="w-5 h-5 text-yellow-400" />}
          gradient="bg-yellow-500/20"
        />
      </div>

      {/* Status Overview */}
      {analytics?.appointmentsByStatus && (
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-primary-400" />
            <h2 className="text-lg font-semibold text-white">Appointment Status Overview</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(analytics.appointmentsByStatus).map(([status, count]) => (
              <div key={status} className="text-center p-4 rounded-xl bg-slate-800/30">
                <p className="text-2xl font-bold text-white mb-1">{count}</p>
                <p className="text-sm text-slate-400 capitalize">{status.toLowerCase()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Appointments */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Appointments</h2>
          <a 
            href="/appointments" 
            className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            View all →
          </a>
        </div>
        {recentAppointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentAppointments.map((appointment) => (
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
            <p className="text-slate-400">No appointments yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
