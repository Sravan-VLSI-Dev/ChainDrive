import { motion } from 'framer-motion';
import { Car, MapPin, Gauge, Clock } from 'lucide-react';
import { Vehicle } from '@/types/vehicle';
import { formatDistanceToNow } from 'date-fns';

const statusColors = {
  Active: 'bg-success',
  Idle: 'bg-muted-foreground',
  Alert: 'bg-destructive',
};

interface VehicleListProps {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  onVehicleSelect: (vehicle: Vehicle) => void;
}

export const VehicleList = ({ vehicles, selectedVehicle, onVehicleSelect }: VehicleListProps) => {
  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center gap-3">
        <Car className="w-5 h-5 text-primary" />
        <h2 className="font-semibold text-lg">Fleet Overview</h2>
        <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full">
          {vehicles.length} vehicles
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-2">
        {vehicles.map((vehicle, index) => (
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.02 }}
            onClick={() => onVehicleSelect(vehicle)}
            className={`
              p-3 rounded-lg cursor-pointer transition-all duration-200
              hover:bg-secondary/70 border border-transparent
              ${selectedVehicle?.id === vehicle.id ? 'bg-secondary border-primary/50' : 'bg-secondary/30'}
            `}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Car className="w-5 h-5 text-primary" />
                </div>
                <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-card ${statusColors[vehicle.status]}`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm truncate">{vehicle.name}</p>
                  <span className="text-xs text-muted-foreground font-mono">{vehicle.id}</span>
                </div>
                <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Gauge className="w-3 h-3" />
                    {vehicle.speed} km/h
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {vehicle.location.lat.toFixed(3)}, {vehicle.location.lng.toFixed(3)}
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  vehicle.status === 'Active' ? 'bg-success/20 text-success' :
                  vehicle.status === 'Alert' ? 'bg-destructive/20 text-destructive' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {vehicle.status}
                </span>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1 justify-end">
                  <Clock className="w-3 h-3" />
                  {formatDistanceToNow(vehicle.lastUpdate, { addSuffix: true })}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
