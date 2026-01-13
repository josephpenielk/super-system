import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { KPIMetric } from '../../types';

interface MetricTileProps {
  metric: KPIMetric;
  icon?: LucideIcon;
}

export function MetricTile({ metric, icon: Icon }: MetricTileProps) {
  const formatValue = (value: number, format?: string) => {
    switch (format) {
      case 'currency':
        return `$${value.toLocaleString()}`;
      case 'percentage':
        return `${value}%`;
      default:
        return value.toLocaleString();
    }
  };

  const deltaIsPositive = (metric.delta ?? 0) >= 0;

  return (
    <motion.div
      className="metric-tile"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium uppercase tracking-wider">
            {metric.label}
          </p>
          <p className="text-3xl font-semibold text-slate-900 dark:text-slate-50 mt-2">
            {formatValue(metric.value, metric.format)}
          </p>
          {metric.delta !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${
              deltaIsPositive ? 'text-salud-green-600' : 'text-red-600'
            }`}>
              {deltaIsPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="font-medium">
                {deltaIsPositive ? '+' : ''}{metric.delta}%
              </span>
              {metric.deltaLabel && (
                <span className="text-slate-500 dark:text-slate-400 ml-1">
                  {metric.deltaLabel}
                </span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className="p-3 rounded-lg bg-salud-green-500/10 text-salud-green-600">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
