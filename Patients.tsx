import { useEffect, useState } from 'react';
import { Users, Phone, Mail, Calendar } from 'lucide-react';
import { patientsApi, Patient } from '../services/api';

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await patientsApi.getAll();
      setPatients(res.data);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-primary-400 animate-spin" />
          <span className="text-slate-300">Loading patients...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Patients</h1>
        <p className="text-slate-400">View all registered patients from WhatsApp bookings</p>
      </div>

      {/* Patients Table */}
      {patients.length > 0 ? (
        <div className="glass-card overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-800/50">
              <tr>
                <th className="table-header">Patient</th>
                <th className="table-header">Phone</th>
                <th className="table-header">Email</th>
                <th className="table-header">Appointments</th>
                <th className="table-header">Registered</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="table-cell">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center">
                        <span className="text-sm font-semibold text-white">
                          {patient.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <span className="font-medium text-white">{patient.name}</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span>{patient.phone}</span>
                    </div>
                  </td>
                  <td className="table-cell">
                    {patient.email ? (
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span>{patient.email}</span>
                      </div>
                    ) : (
                      <span className="text-slate-500">-</span>
                    )}
                  </td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>{patient._count?.appointments || 0}</span>
                    </div>
                  </td>
                  <td className="table-cell text-slate-400">
                    {new Date(patient.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="glass-card p-12 text-center">
          <Users className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No patients registered yet</p>
          <p className="text-sm text-slate-500 mt-2">
            Patients are automatically registered when they book via WhatsApp
          </p>
        </div>
      )}
    </div>
  );
}
