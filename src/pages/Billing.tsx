import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { useCRMStore } from '../store/useCRMStore';
import { CreditCard, Calendar, Users, Check } from 'lucide-react';

export function Billing() {
  const { billing, currentUser } = useCRMStore();

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Billing & Subscription
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
            Manage your Salud CRM subscription
          </p>
        </motion.div>

        {/* Current Plan Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <GlassPanel className="p-8 bg-gradient-to-br from-salud-green-500/10 to-salud-terracotta-500/10">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-50 mb-2">
                {billing.planName}
              </h2>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-4xl font-bold text-salud-green-600">
                  ${billing.price}
                </span>
                <span className="text-slate-600 dark:text-slate-400">/ month</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="glass-card p-4 text-center">
                <Calendar className="w-6 h-6 text-salud-green-600 mx-auto mb-2" />
                <p className="text-xs text-slate-600 dark:text-slate-400">Renewal Date</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 mt-1">
                  {new Date(billing.renewalDate).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>
              <div className="glass-card p-4 text-center">
                <Users className="w-6 h-6 text-salud-green-600 mx-auto mb-2" />
                <p className="text-xs text-slate-600 dark:text-slate-400">Team Seats</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 mt-1">
                  {billing.seats} seats
                </p>
              </div>
              <div className="glass-card p-4 text-center">
                <CreditCard className="w-6 h-6 text-salud-green-600 mx-auto mb-2" />
                <p className="text-xs text-slate-600 dark:text-slate-400">Status</p>
                <p className="text-sm font-semibold text-salud-green-600 mt-1 capitalize">
                  {billing.status}
                </p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                Plan includes:
              </p>
              {[
                'Unlimited leads and customers',
                'Pipeline management with drag & drop',
                'Email campaigns & newsletters',
                'Ecwid integration',
                'Priority support',
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-salud-green-600" />
                  <span className="text-sm text-slate-700 dark:text-slate-300">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1">
                Update Payment Method
              </Button>
              <Button variant="primary" className="flex-1">
                Upgrade Plan
              </Button>
            </div>
          </GlassPanel>
        </motion.div>

        {/* Usage Card */}
        <GlassPanel className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
            Current Usage
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-slate-600 dark:text-slate-400">Active Users</span>
                <span className="font-medium text-slate-900 dark:text-slate-50">
                  3 / {billing.seats}
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(3 / billing.seats) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </Layout>
  );
}
