import { Vehicle, BlockchainEvent, V2VAlert, EventType, Severity, Location } from '@/types/vehicle';

// Bangalore city center coordinates
const BANGALORE_CENTER: Location = { lat: 12.9716, lng: 77.5946 };

// Generate random location within radius of center (in km)
const generateRandomLocation = (center: Location, radiusKm: number): Location => {
  const radiusDeg = radiusKm / 111; // Approximate conversion
  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.random() * radiusDeg;
  return {
    lat: center.lat + distance * Math.cos(angle),
    lng: center.lng + distance * Math.sin(angle),
  };
};

// Generate vehicle names
const vehicleNames = [
  'Alpha-01', 'Bravo-02', 'Charlie-03', 'Delta-04', 'Echo-05',
  'Foxtrot-06', 'Golf-07', 'Hotel-08', 'India-09', 'Juliet-10',
  'Kilo-11', 'Lima-12', 'Mike-13', 'November-14', 'Oscar-15',
  'Papa-16', 'Quebec-17', 'Romeo-18', 'Sierra-19', 'Tango-20',
  'Uniform-21', 'Victor-22', 'Whiskey-23', 'X-ray-24', 'Yankee-25'
];

// Generate initial vehicles with varied statuses
export const generateVehicles = (count: number = 20): Vehicle[] => {
  return Array.from({ length: count }, (_, i) => {
    // Ensure some vehicles are Idle and Alert
    let status: Vehicle['status'];
    if (i === 2 || i === 8) {
      status = 'Idle';
    } else if (i === 5 || i === 12) {
      status = 'Alert';
    } else {
      status = 'Active';
    }
    
    return {
      id: `V${String(i + 1).padStart(3, '0')}`,
      name: vehicleNames[i] || `Vehicle-${i + 1}`,
      speed: status === 'Idle' ? 0 : Math.floor(Math.random() * 80) + 20,
      location: generateRandomLocation(BANGALORE_CENTER, 10),
      status,
      heading: Math.floor(Math.random() * 360),
      lastUpdate: new Date(),
    };
  });
};

// Generate random transaction hash
const generateTxHash = (): string => {
  const chars = '0123456789abcdef';
  return '0x' + Array.from({ length: 64 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

// Event types with their typical severities
const eventSeverityMap: Record<EventType, Severity[]> = {
  Brake: ['Medium', 'High'],
  Accident: ['High', 'Critical'],
  Hazard: ['Medium', 'High'],
  SpeedWarning: ['Low', 'Medium'],
  Proximity: ['Low', 'Medium'],
  Normal: ['Low'],
};

// Generate blockchain events
export const generateBlockchainEvents = (vehicles: Vehicle[], count: number = 15): BlockchainEvent[] => {
  const eventTypes: EventType[] = ['Brake', 'Accident', 'Hazard', 'SpeedWarning', 'Proximity', 'Normal'];
  
  return Array.from({ length: count }, (_, i) => {
    const vehicle = vehicles[Math.floor(Math.random() * vehicles.length)];
    const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const possibleSeverities = eventSeverityMap[eventType];
    const severity = possibleSeverities[Math.floor(Math.random() * possibleSeverities.length)];
    
    return {
      eventId: `EVT${String(i + 1).padStart(6, '0')}`,
      transactionHash: generateTxHash(),
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
      eventType,
      location: { ...vehicle.location },
      severity,
      blockNumber: 18000000 + Math.floor(Math.random() * 100000),
      gasUsed: Math.floor(Math.random() * 50000) + 21000,
    };
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
};

// Calculate distance between two locations in km
export const calculateDistance = (loc1: Location, loc2: Location): number => {
  const R = 6371; // Earth's radius in km
  const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
  const dLng = ((loc2.lng - loc1.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((loc1.lat * Math.PI) / 180) *
    Math.cos((loc2.lat * Math.PI) / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Generate V2V alert messages
const alertMessages: Record<EventType, string[]> = {
  Brake: [
    'Sudden braking detected ahead',
    'Emergency brake activated',
    'Hard braking event detected',
  ],
  Accident: [
    'Collision detected ahead',
    'Accident reported on route',
    'Emergency: Vehicle collision',
  ],
  Hazard: [
    'Road hazard detected',
    'Debris on road ahead',
    'Hazardous conditions reported',
  ],
  SpeedWarning: [
    'Speed limit exceeded',
    'High speed alert',
    'Speed warning issued',
  ],
  Proximity: [
    'Vehicle approaching too close',
    'Proximity warning',
    'Close distance alert',
  ],
  Normal: [
    'Status update',
    'Normal operation',
    'Routine check',
  ],
};

// Generate V2V alerts
export const generateV2VAlerts = (
  vehicles: Vehicle[],
  event: BlockchainEvent,
  radiusKm: number = 5
): V2VAlert[] => {
  const senderVehicle = vehicles.find(v => v.id === event.vehicleId);
  if (!senderVehicle) return [];

  const nearbyVehicles = vehicles.filter(v => {
    if (v.id === event.vehicleId) return false;
    const distance = calculateDistance(senderVehicle.location, v.location);
    return distance <= radiusKm;
  });

  if (nearbyVehicles.length === 0) return [];

  const messages = alertMessages[event.eventType];
  const message = messages[Math.floor(Math.random() * messages.length)];

  return nearbyVehicles.map(receiver => ({
    alertId: `ALT${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
    senderVehicleId: event.vehicleId,
    senderVehicleName: event.vehicleName,
    receiverVehicleIds: [receiver.id],
    eventType: event.eventType,
    timestamp: new Date(),
    location: event.location,
    message: `${message} - ${senderVehicle.name}`,
    severity: event.severity,
    distance: calculateDistance(senderVehicle.location, receiver.location),
  }));
};

// Update vehicle positions slightly (simulate movement)
export const updateVehiclePositions = (vehicles: Vehicle[]): Vehicle[] => {
  return vehicles.map(vehicle => {
    if (vehicle.status === 'Idle') return vehicle;
    
    const speedKmPerSecond = vehicle.speed / 3600;
    const headingRad = (vehicle.heading * Math.PI) / 180;
    const distanceKm = speedKmPerSecond * 1; // 1 second of movement
    const distanceDeg = distanceKm / 111;
    
    return {
      ...vehicle,
      location: {
        lat: vehicle.location.lat + distanceDeg * Math.cos(headingRad),
        lng: vehicle.location.lng + distanceDeg * Math.sin(headingRad),
      },
      speed: Math.max(0, Math.min(120, vehicle.speed + (Math.random() - 0.5) * 10)),
      heading: (vehicle.heading + (Math.random() - 0.5) * 20 + 360) % 360,
      lastUpdate: new Date(),
    };
  });
};
