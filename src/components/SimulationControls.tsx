import { motion } from 'framer-motion';
import { 
  AlertTriangle, 
  Car, 
  Gauge, 
  Radio, 
  Play, 
  Pause,
  RotateCcw,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EventType, Vehicle } from '@/types/vehicle';

interface SimulationControlsProps {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  isSimulating: boolean;
  onTriggerEvent: (eventType: EventType) => void;
  onToggleSimulation: () => void;
  onReset: () => void;
}

const eventButtons: { type: EventType; icon: React.ElementType; label: string; variant: 'destructive' | 'warning' | 'caution' | 'default' }[] = [
  { type: 'Brake', icon: Zap, label: 'Hard Brake', variant: 'caution' },
  { type: 'Accident', icon: AlertTriangle, label: 'Accident', variant: 'destructive' },
  { type: 'Hazard', icon: AlertTriangle, label: 'Hazard', variant: 'warning' },
  { type: 'SpeedWarning', icon: Gauge, label: 'Speed Warning', variant: 'caution' },
  { type: 'Proximity', icon: Radio, label: 'Proximity Alert', variant: 'default' },
];

const buttonVariantClasses = {
  destructive: 'bg-destructive hover:bg-destructive/90 text-destructive-foreground',
  warning: 'bg-warning hover:bg-warning/90 text-warning-foreground',
  caution: 'bg-caution hover:bg-caution/90 text-caution-foreground',
  default: 'bg-primary hover:bg-primary/90 text-primary-foreground',
};

export const SimulationControls = ({
  vehicles,
  selectedVehicle,
  isSimulating,
  onTriggerEvent,
  onToggleSimulation,
  onReset,
}: SimulationControlsProps) => {
  return (
    <motion.div
      className="glass-panel p-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3 mb-4">
        <Car className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-lg">Simulation Controls</h2>
      </div>
      
      {/* Selected Vehicle Info */}
      <div className="mb-4 p-3 bg-secondary/50 rounded-lg border border-border/50">
        {selectedVehicle ? (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Car className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{selectedVehicle.name}</p>
              <p className="text-xs text-muted-foreground">
                {selectedVehicle.speed} km/h • {selectedVehicle.status}
              </p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs font-mono text-muted-foreground">{selectedVehicle.id}</p>
              <p className="text-xs text-muted-foreground">
                {selectedVehicle.location.lat.toFixed(4)}, {selectedVehicle.location.lng.toFixed(4)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-2">
            Click a vehicle on the map to select it
          </p>
        )}
      </div>
      
      {/* Simulation Controls */}
      <div className="flex gap-2 mb-4">
        <Button
          onClick={onToggleSimulation}
          variant="outline"
          className="flex-1"
        >
          {isSimulating ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Start
            </>
          )}
        </Button>
        <Button
          onClick={onReset}
          variant="outline"
        >
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>
      
      {/* Event Trigger Buttons */}
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground mb-2">Trigger Events</p>
        <div className="grid grid-cols-2 gap-2">
          {eventButtons.map(({ type, icon: Icon, label, variant }) => (
            <motion.button
              key={type}
              onClick={() => onTriggerEvent(type)}
              disabled={!selectedVehicle}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                flex items-center justify-center gap-2 p-3 rounded-lg font-medium text-sm
                transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                ${buttonVariantClasses[variant]}
              `}
            >
              <Icon className="w-4 h-4" />
              {label}
            </motion.button>
          ))}
        </div>
      </div>
      
      {/* Stats */}
      <div className="mt-4 pt-4 border-t border-border/50 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">{vehicles.length}</p>
          <p className="text-xs text-muted-foreground">Vehicles</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-success">
            {vehicles.filter(v => v.status === 'Active').length}
          </p>
          <p className="text-xs text-muted-foreground">Active</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-warning">
            {vehicles.filter(v => v.status === 'Alert').length}
          </p>
          <p className="text-xs text-muted-foreground">Alerts</p>
        </div>
      </div>
    </motion.div>
  );
};
