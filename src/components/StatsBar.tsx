import { motion } from 'framer-motion';
import { Car, Activity, Blocks, AlertTriangle, Gauge, TrendingUp } from 'lucide-react';
import { DashboardStats } from '@/types/vehicle';

interface StatsBarProps {
  stats: DashboardStats;
}

const statItems = [
  { key: 'totalVehicles', label: 'Total Vehicles', icon: Car, color: 'text-primary' },
  { key: 'activeVehicles', label: 'Active', icon: Activity, color: 'text-success' },
  { key: 'totalEvents', label: 'Blockchain Events', icon: Blocks, color: 'text-accent' },
  { key: 'alertsToday', label: 'Alerts Today', icon: AlertTriangle, color: 'text-warning' },
  { key: 'averageSpeed', label: 'Avg Speed (km/h)', icon: Gauge, color: 'text-caution' },
] as const;

export const StatsBar = ({ stats }: StatsBarProps) => {
  return (
    <motion.div
      className="glass-panel p-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between gap-4 overflow-x-auto scrollbar-thin">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          const value = stats[item.key];
          
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center gap-3 px-4 py-2 bg-secondary/30 rounded-lg min-w-fit"
            >
              <div className={`p-2 rounded-lg bg-card ${item.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-2xl font-bold tabular-nums">
                  {typeof value === 'number' ? value.toLocaleString() : value}
                </p>
                <p className="text-xs text-muted-foreground whitespace-nowrap">{item.label}</p>
              </div>
            </motion.div>
          );
        })}
        
        <div className="flex items-center gap-2 ml-auto text-xs text-muted-foreground">
          <TrendingUp className="w-4 h-4 text-success" />
          <span>Live</span>
          <span className="w-2 h-2 bg-success rounded-full status-indicator" />
        </div>
      </div>
    </motion.div>
  );
};
