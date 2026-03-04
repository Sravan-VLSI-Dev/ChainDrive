import { useEffect, useRef, memo } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import { Vehicle, V2VAlert } from '@/types/vehicle';

interface VehicleMapProps {
  vehicles: Vehicle[];
  alerts: V2VAlert[];
  selectedVehicle: Vehicle | null;
  onVehicleSelect: (vehicle: Vehicle) => void;
}

// Custom marker icons based on vehicle status
const createVehicleIcon = (status: Vehicle['status'], isSelected: boolean): L.DivIcon => {
  const colorMap = {
    Active: '#22c55e',  // green
    Idle: '#6b7280',    // gray
    Alert: '#ef4444',   // red
  };
  
  const color = colorMap[status];
  const size = isSelected ? 20 : 14;
  const borderWidth = isSelected ? 3 : 2;
  
  return L.divIcon({
    className: 'custom-vehicle-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: ${borderWidth}px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        ${isSelected ? 'animation: pulse 1.5s ease-in-out infinite;' : ''}
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

// Inject pulse animation CSS
const injectStyles = () => {
  if (!document.getElementById('vehicle-marker-styles')) {
    const style = document.createElement('style');
    style.id = 'vehicle-marker-styles';
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.3); opacity: 0.8; }
      }
      .custom-vehicle-marker {
        background: transparent !important;
        border: none !important;
      }
    `;
    document.head.appendChild(style);
  }
};

const VehicleMapContent = memo(({ vehicles, alerts, selectedVehicle, onVehicleSelect }: VehicleMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const alertCirclesRef = useRef<L.Circle[]>([]);

  // Initialize map
  useEffect(() => {
    injectStyles();
    
    if (!mapContainerRef.current || mapRef.current) return;

    // Bangalore center
    const center: L.LatLngExpression = [12.9716, 77.5946];
    
    mapRef.current = L.map(mapContainerRef.current, {
      center,
      zoom: 12,
      zoomControl: true,
    });

    // Add tile layer with lighter theme
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(mapRef.current);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update vehicle markers
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;
    const existingMarkerIds = new Set(markersRef.current.keys());

    vehicles.forEach(vehicle => {
      const isSelected = selectedVehicle?.id === vehicle.id;
      const icon = createVehicleIcon(vehicle.status, isSelected);
      const position: L.LatLngExpression = [vehicle.location.lat, vehicle.location.lng];

      if (markersRef.current.has(vehicle.id)) {
        // Update existing marker
        const marker = markersRef.current.get(vehicle.id)!;
        marker.setLatLng(position);
        marker.setIcon(icon);
        existingMarkerIds.delete(vehicle.id);
      } else {
        // Create new marker
        const marker = L.marker(position, { icon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family: 'JetBrains Mono', monospace; font-size: 12px;">
              <strong>${vehicle.name}</strong><br/>
              ID: ${vehicle.id}<br/>
              Speed: ${vehicle.speed} km/h<br/>
              Status: ${vehicle.status}
            </div>
          `);
        
        marker.on('click', () => onVehicleSelect(vehicle));
        markersRef.current.set(vehicle.id, marker);
      }
    });

    // Remove stale markers
    existingMarkerIds.forEach(id => {
      const marker = markersRef.current.get(id);
      if (marker) {
        marker.remove();
        markersRef.current.delete(id);
      }
    });
  }, [vehicles, selectedVehicle, onVehicleSelect]);

  // Update alert circles
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    // Remove old circles
    alertCirclesRef.current.forEach(circle => circle.remove());
    alertCirclesRef.current = [];

    // Add new circles for high-severity alerts
    const recentAlerts = alerts
      .filter(a => a.severity === 'High' || a.severity === 'Critical')
      .slice(0, 5);

    recentAlerts.forEach(alert => {
      const circle = L.circle([alert.location.lat, alert.location.lng], {
        color: alert.severity === 'Critical' ? '#ef4444' : '#f97316',
        fillColor: alert.severity === 'Critical' ? '#ef4444' : '#f97316',
        fillOpacity: 0.2,
        radius: 500, // 500 meters
        weight: 2,
      }).addTo(map);
      
      alertCirclesRef.current.push(circle);
    });
  }, [alerts]);

  // Pan to selected vehicle
  useEffect(() => {
    if (!mapRef.current || !selectedVehicle) return;
    mapRef.current.panTo([selectedVehicle.location.lat, selectedVehicle.location.lng], {
      animate: true,
      duration: 0.5,
    });
  }, [selectedVehicle]);

  return (
    <div className="relative h-full w-full rounded-xl overflow-hidden border border-border/50">
      <div ref={mapContainerRef} className="h-full w-full" />
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass-panel p-3 rounded-lg text-xs space-y-2 z-[1000]">
        <div className="font-semibold text-foreground mb-2">Vehicle Status</div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-success border-2 border-card" />
          <span className="text-muted-foreground">Active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-muted-foreground border-2 border-card" />
          <span className="text-muted-foreground">Idle</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive border-2 border-card" />
          <span className="text-muted-foreground">Alert</span>
        </div>
      </div>

      {/* Selected vehicle info */}
      {selectedVehicle && (
        <div className="absolute top-4 right-4 glass-panel p-3 rounded-lg text-xs z-[1000]">
          <div className="font-semibold text-foreground">{selectedVehicle.name}</div>
          <div className="text-muted-foreground mt-1">
            Speed: {selectedVehicle.speed} km/h
          </div>
          <div className="text-muted-foreground">
            Lat: {selectedVehicle.location.lat.toFixed(4)}
          </div>
          <div className="text-muted-foreground">
            Lng: {selectedVehicle.location.lng.toFixed(4)}
          </div>
        </div>
      )}
    </div>
  );
});

VehicleMapContent.displayName = 'VehicleMapContent';

export const VehicleMap = (props: VehicleMapProps) => {
  return <VehicleMapContent {...props} />;
};

export default VehicleMap;
