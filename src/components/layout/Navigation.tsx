import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  GitBranch,
  Users,
  UserCircle,
  List,
  Megaphone,
  CreditCard,
  Settings,
  Leaf,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Pipeline', path: '/pipeline', icon: GitBranch },
  { label: 'Leads', path: '/leads', icon: UserCircle },
  { label: 'Customers', path: '/customers', icon: Users },
  { label: 'Lists', path: '/lists', icon: List },
  { label: 'Marketing', path: '/marketing', icon: Megaphone },
  { label: 'Billing', path: '/billing', icon: CreditCard },
  { label: 'Settings', path: '/settings', icon: Settings },
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="glass-panel border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-2 rounded-lg bg-gradient-to-br from-salud-green-500 to-salud-green-600"
            >
              <Leaf className="w-5 h-5 text-white" />
            </motion.div>
            <div>
              <h1 className="text-xl font-semibold text-slate-900 dark:text-slate-50 tracking-tight">
                Salud
              </h1>
              <p className="text-xs text-slate-500 -mt-0.5">Wellness CRM</p>
            </div>
          </Link>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-tab ${isActive ? 'active' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-salud-green-400 to-salud-green-600 flex items-center justify-center text-white text-sm font-medium">
                JD
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
