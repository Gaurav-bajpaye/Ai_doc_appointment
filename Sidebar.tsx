import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Calendar, 
  Users, 
  MessageSquare,
  Activity
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/doctors', icon: Stethoscope, label: 'Doctors' },
  { path: '/appointments', icon: Calendar, label: 'Appointments' },
  { path: '/patients', icon: Users, label: 'Patients' },
  { path: '/chat-test', icon: MessageSquare, label: 'AI Chat Test' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 w-64 h-screen glass border-r border-slate-700/50">
      <div className="p-6">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">MediBook</h1>
            <p className="text-xs text-slate-400">AI Appointments</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="glass-card p-4 bg-gradient-to-br from-primary-600/20 to-accent-600/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <span className="text-white font-semibold">WA</span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">WhatsApp Bot</p>
              <p className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Active
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
