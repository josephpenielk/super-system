import { motion } from 'framer-motion';
import { Users, UserPlus, DollarSign, Mail, TrendingUp, Calendar } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { MetricTile } from '../components/ui/MetricTile';
import { useCRMStore } from '../store/useCRMStore';
import { Tag } from '../components/ui/Tag';

export function Dashboard() {
  const { dashboardData, activities } = useCRMStore();

  const kpiIcons = {
    newLeads: UserPlus,
    newCustomers: Users,
    revenue: DollarSign,
    newsletterPerformance: Mail,
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Your wellness community at a glance
          </p>
        </motion.div>

        {/* KPI Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {Object.entries(dashboardData.kpis).map(([key, metric]) => {
            const Icon = kpiIcons[key as keyof typeof kpiIcons];
            return (
              <MetricTile
                key={key}
                metric={metric}
                icon={Icon}
              />
            );
          })}
        </div>

        {/* Pipeline Overview */}
        <GlassPanel className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                Pipeline Overview
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Current deals by stage
              </p>
            </div>
            <button className="btn-ghost flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              View Pipeline
            </button>
          </div>

          {/* Funnel Chart */}
          <div className="space-y-3">
            {dashboardData.pipelineOverview.map((stage, index) => {
              const maxValue = Math.max(...dashboardData.pipelineOverview.map(s => s.value));
              const widthPercentage = maxValue > 0 ? (stage.value / maxValue) * 100 : 0;

              return (
                <motion.div
                  key={stage.stageId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-4 hover:bg-white/12 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium text-slate-900 dark:text-slate-50">
                        {stage.stageName}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {stage.count} deal{stage.count !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      ${stage.value.toLocaleString()}
                    </div>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${widthPercentage}%` }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassPanel>

        {/* Activity Feed & Insights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Feed */}
          <GlassPanel className="lg:col-span-2 p-6">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-4">
              Recent Activity
            </h2>
            <div className="space-y-3">
              {activities.slice(0, 5).map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <div className="p-2 rounded-lg bg-salud-green-500/10 text-salud-green-600">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-900 dark:text-slate-50 mb-1">
                      {activity.description}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(activity.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <Tag label={activity.type.replace('_', ' ')} />
                </motion.div>
              ))}
            </div>
          </GlassPanel>

          {/* Wellness Insights Card */}
          <GlassPanel className="p-6 bg-gradient-to-br from-salud-green-500/10 to-salud-terracotta-500/10">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                  Wellness Insight
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Bringing your community closer
                </p>
              </div>

              <div className="glass-card p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-salud-terracotta-500/20 text-salud-terracotta-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                      20 customers haven't ordered in 90+ days
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Consider a reactivation email to re-engage them.
                    </p>
                  </div>
                </div>
                <button className="btn-primary w-full text-sm">
                  Create Reactivation Campaign
                </button>
              </div>

              <div className="glass-card p-4">
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                  Follow-up streak
                </p>
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-semibold text-salud-green-600">
                    5 days
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((day) => (
                      <div
                        key={day}
                        className="w-2 h-6 rounded-full bg-salud-green-500"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                  Keep up the great work!
                </p>
              </div>
            </div>
          </GlassPanel>
        </div>
      </div>
    </Layout>
  );
}
