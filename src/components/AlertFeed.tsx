import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Car, AlertCircle, Gauge, Radio, CheckCircle } from 'lucide-react';
import { V2VAlert, EventType } from '@/types/vehicle';
import { formatDistanceToNow } from 'date-fns';

const eventIcons: Record<EventType, React.ElementType> = {
  Brake: AlertCircle,
  Accident: AlertTriangle,
  Hazard: AlertTriangle,
  SpeedWarning: Gauge,
  Proximity: Radio,
  Normal: CheckCircle,
};

const severityClasses = {
  Low: 'alert-normal',
  Medium: 'alert-brake',
  High: 'alert-hazard',
  Critical: 'alert-accident',
};

interface AlertFeedProps {
  alerts: V2VAlert[];
  maxAlerts?: number;
}

export const AlertFeed = ({ alerts, maxAlerts = 10 }: AlertFeedProps) => {
  const displayAlerts = alerts.slice(0, maxAlerts);

  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center gap-3">
        <div className="relative">
          <Radio className="w-5 h-5 text-primary" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full status-indicator" />
        </div>
        <h2 className="font-semibold text-lg">V2V Alert Feed</h2>
        <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
          {alerts.length} alerts
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3">
        <AnimatePresence mode="popLayout">
          {displayAlerts.map((alert, index) => {
            const Icon = eventIcons[alert.eventType];
            
            return (
              <motion.div
                key={alert.alertId}
                initial={{ opacity: 0, x: 20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`p-3 rounded-lg border ${severityClasses[alert.severity]} transition-all hover:scale-[1.02]`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-current/10">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-sm">{alert.eventType}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-current/20">
                        {alert.severity}
                      </span>
                    </div>
                    <p className="text-sm opacity-90 truncate">{alert.message}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs opacity-70">
                      <span className="flex items-center gap-1">
                        <Car className="w-3 h-3" />
                        {alert.senderVehicleName}
                      </span>
                      <span>{alert.distance.toFixed(1)} km away</span>
                      <span className="ml-auto">
                        {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {displayAlerts.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-12">
            <Radio className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-sm">No active alerts</p>
            <p className="text-xs mt-1">Trigger events to see V2V communications</p>
          </div>
        )}
      </div>
    </div>
  );
};
