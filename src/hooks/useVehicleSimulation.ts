import { useState, useEffect, useCallback } from 'react';
import { 
  Vehicle, 
  BlockchainEvent, 
  V2VAlert, 
  EventType, 
  DashboardStats,
  Severity 
} from '@/types/vehicle';
import { 
  generateVehicles, 
  generateBlockchainEvents, 
  generateV2VAlerts,
  updateVehiclePositions 
} from '@/data/vehicleData';
import { generateTransactionHash, generateBlockHash, generateEventId } from '@/blockchain/hashUtils';
import { isCriticalEvent } from '@/blockchain/types';
import { simulatedBlockchain } from '@/blockchain/simulatedChain';
import { blockChain, Block } from '@/blockchain/blockChain';

const VEHICLE_COUNT = 20;
const UPDATE_INTERVAL = 1000;
const ALERT_RADIUS_KM = 5;

const eventSeverityMap: Record<EventType, Severity[]> = {
  Brake: ['Medium', 'High'],
  Accident: ['High', 'Critical'],
  Hazard: ['Medium', 'High'],
  SpeedWarning: ['Low', 'Medium'],
  Proximity: ['Low', 'Medium'],
  Normal: ['Low'],
};

export const useVehicleSimulation = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => generateVehicles(VEHICLE_COUNT));
  const [events, setEvents] = useState<BlockchainEvent[]>(() => generateBlockchainEvents(generateVehicles(VEHICLE_COUNT), 10));
  const [alerts, setAlerts] = useState<V2VAlert[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isSimulating, setIsSimulating] = useState(true);
  const [blocks, setBlocks] = useState<Block[]>(() => blockChain.getChain());
  const [isChainValid, setIsChainValid] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalVehicles: VEHICLE_COUNT,
    activeVehicles: 0,
    totalEvents: 0,
    alertsToday: 0,
    averageSpeed: 0,
  });

  // Update stats
  useEffect(() => {
    const activeCount = vehicles.filter(v => v.status === 'Active').length;
    const avgSpeed = Math.round(
      vehicles.reduce((sum, v) => sum + v.speed, 0) / vehicles.length
    );
    
    setStats({
      totalVehicles: vehicles.length,
      activeVehicles: activeCount,
      totalEvents: events.length,
      alertsToday: alerts.length,
      averageSpeed: avgSpeed,
    });
  }, [vehicles, events, alerts]);

  // Simulation loop
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setVehicles(prev => updateVehiclePositions(prev));
      
      // Update selected vehicle reference
      setSelectedVehicle(prev => {
        if (!prev) return null;
        return vehicles.find(v => v.id === prev.id) || null;
      });
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [isSimulating, vehicles]);

  // Trigger event with blockchain integration
  const triggerEvent = useCallback(async (eventType: EventType) => {
    if (!selectedVehicle) return;

    const possibleSeverities = eventSeverityMap[eventType];
    const severity = possibleSeverities[Math.floor(Math.random() * possibleSeverities.length)];
    const timestamp = Date.now();
    const blockchainState = simulatedBlockchain.getState();

    // Generate proper event ID using blockchain hash utils
    const eventId = generateEventId(
      selectedVehicle.id,
      timestamp,
      eventType,
      selectedVehicle.location.lat,
      selectedVehicle.location.lng
    );

    // Try to log to blockchain if critical
    let txHash = generateTransactionHash();
    let blockNumber = blockchainState.currentBlock;
    let gasUsed = 21000 + Math.floor(Math.random() * 20000);

    if (isCriticalEvent(eventType, severity)) {
      try {
        const result = await simulatedBlockchain.logEvent(
          selectedVehicle.id,
          timestamp,
          eventType,
          selectedVehicle.location.lat,
          selectedVehicle.location.lng,
          severity
        );
        
        if (result) {
          txHash = result.txHash;
          blockNumber = result.blockNumber;
          gasUsed = 45000 + Math.floor(Math.random() * 15000);
        }
      } catch (error) {
        console.log('Blockchain logging:', error);
      }
    }

    const newEvent: BlockchainEvent = {
      eventId,
      transactionHash: txHash,
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      timestamp: new Date(timestamp),
      eventType,
      location: { ...selectedVehicle.location },
      severity,
      blockNumber,
      gasUsed,
    };

    setEvents(prev => [newEvent, ...prev]);

    // Add transaction to the chain (block mines every 10 events)
    blockChain.addTransaction({
      vehicleId: selectedVehicle.id,
      vehicleName: selectedVehicle.name,
      eventType,
      severity,
      lat: selectedVehicle.location.lat,
      lng: selectedVehicle.location.lng,
      txHash: txHash,
      timestamp,
      speed: selectedVehicle.speed,
      brakingForce: eventType === 'Brake' ? Math.round(50 + Math.random() * 50) : undefined,
    });
    setBlocks(blockChain.getChain());
    setIsChainValid(blockChain.isValid());

    // Update vehicle status
    setVehicles(prev => prev.map(v => 
      v.id === selectedVehicle.id
        ? { ...v, status: eventType === 'Normal' ? 'Active' : 'Alert' }
        : v
    ));

    // Generate V2V alerts for nearby vehicles
    const newAlerts = generateV2VAlerts(vehicles, newEvent, ALERT_RADIUS_KM);
    if (newAlerts.length > 0) {
      setAlerts(prev => [...newAlerts, ...prev]);
    }

    // Reset alert status after delay
    if (eventType !== 'Normal') {
      setTimeout(() => {
        setVehicles(prev => prev.map(v =>
          v.id === selectedVehicle.id ? { ...v, status: 'Active' } : v
        ));
      }, 5000);
    }
  }, [selectedVehicle, vehicles]);

  // Refresh chain state (e.g. after tamper)
  const refreshChain = useCallback(() => {
    setBlocks(blockChain.getChain());
    setIsChainValid(blockChain.isValid());
  }, []);

  // Reset simulation
  const resetSimulation = useCallback(() => {
    const newVehicles = generateVehicles(VEHICLE_COUNT);
    setVehicles(newVehicles);
    setEvents(generateBlockchainEvents(newVehicles, 10));
    setAlerts([]);
    setSelectedVehicle(null);
  }, []);

  // Toggle simulation
  const toggleSimulation = useCallback(() => {
    setIsSimulating(prev => !prev);
  }, []);

  return {
    vehicles,
    events,
    alerts,
    selectedVehicle,
    setSelectedVehicle,
    isSimulating,
    stats,
    triggerEvent,
    resetSimulation,
    toggleSimulation,
    blocks,
    isChainValid,
    refreshChain,
  };
};

