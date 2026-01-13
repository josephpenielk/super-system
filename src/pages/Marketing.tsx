import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { useCRMStore } from '../store/useCRMStore';
import { Plus, Mail, TrendingUp, Users, MousePointerClick } from 'lucide-react';

export function Marketing() {
  const { newsletters } = useCRMStore();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      draft: 'bg-slate-500/20 text-slate-700 border-slate-500/30',
      scheduled: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
      sent: 'bg-green-500/20 text-green-700 border-green-500/30',
    };
    return colors[status] || '';
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
              Marketing
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Create and manage your wellness campaigns
            </p>
          </div>
          <Button variant="primary" icon={Plus}>
            New Campaign
          </Button>
        </motion.div>

        {/* Campaigns List */}
        <div className="space-y-4">
          {newsletters.map((newsletter, index) => (
            <motion.div
              key={newsletter.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassPanel className="p-6 hover:shadow-xl transition-shadow cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Mail className="w-5 h-5 text-salud-green-600" />
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {newsletter.name}
                      </h3>
                      <Tag
                        label={newsletter.status}
                        className={getStatusColor(newsletter.status)}
                      />
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      {newsletter.subject}
                    </p>

                    {newsletter.metrics && (
                      <div className="grid grid-cols-4 gap-4">
                        <div className="glass-card p-3">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                            <Users className="w-4 h-4" />
                            <span className="text-xs">Recipients</span>
                          </div>
                          <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                            {newsletter.metrics.recipients}
                          </p>
                        </div>
                        <div className="glass-card p-3">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                            <Mail className="w-4 h-4" />
                            <span className="text-xs">Opens</span>
                          </div>
                          <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                            {newsletter.metrics.opens}
                          </p>
                          <p className="text-xs text-salud-green-600 mt-1">
                            {((newsletter.metrics.opens / newsletter.metrics.recipients) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="glass-card p-3">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                            <MousePointerClick className="w-4 h-4" />
                            <span className="text-xs">Clicks</span>
                          </div>
                          <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                            {newsletter.metrics.clicks}
                          </p>
                          <p className="text-xs text-salud-green-600 mt-1">
                            {((newsletter.metrics.clicks / newsletter.metrics.recipients) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="glass-card p-3">
                          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-xs">CTR</span>
                          </div>
                          <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                            {((newsletter.metrics.clicks / newsletter.metrics.opens) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    )}

                    {newsletter.status === 'scheduled' && newsletter.scheduledAt && (
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
                        Scheduled for:{' '}
                        {new Date(newsletter.scheduledAt).toLocaleString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                    )}
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
