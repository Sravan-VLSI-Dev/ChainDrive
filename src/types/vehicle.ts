export type EventType = 'Brake' | 'Accident' | 'Hazard' | 'SpeedWarning' | 'Proximity' | 'Normal';

export type Severity = 'Low' | 'Medium' | 'High' | 'Critical';

export interface Location {
  lat: number;
  lng: number;
}

export interface Vehicle {
  id: string;
  name: string;
  speed: number;
  location: Location;
  status: 'Active' | 'Idle' | 'Alert';
  heading: number;
  lastUpdate: Date;
}

export interface BlockchainEvent {
  eventId: string;
  transactionHash: string;
  vehicleId: string;
  vehicleName: string;
  timestamp: Date;
  eventType: EventType;
  location: Location;
  severity: Severity;
  blockNumber: number;
  gasUsed: number;
}

export interface V2VAlert {
  alertId: string;
  senderVehicleId: string;
  senderVehicleName: string;
  receiverVehicleIds: string[];
  eventType: EventType;
  timestamp: Date;
  location: Location;
  message: string;
  severity: Severity;
  distance: number;
}

export interface DashboardStats {
  totalVehicles: number;
  activeVehicles: number;
  totalEvents: number;
  alertsToday: number;
  averageSpeed: number;
}
