import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { simulatedBlockchain } from './simulatedChain';
import { BlockchainState, VerificationResult, OnChainEvent } from './types';

interface BlockchainContextType {
  state: BlockchainState;
  isConnected: boolean;
  toggleConnection: () => void;
  logEvent: (
    vehicleId: string,
    timestamp: number,
    eventType: string,
    lat: number,
    lon: number,
    severity: string
  ) => Promise<{ txHash: string; blockNumber: number; eventId: string } | null>;
  verifyTransaction: (txHash: string) => Promise<VerificationResult>;
  getOnChainEvents: () => OnChainEvent[];
}

const BlockchainContext = createContext<BlockchainContextType | null>(null);

export const BlockchainProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<BlockchainState>(simulatedBlockchain.getState());
  const [isConnected, setIsConnected] = useState(true);

  // Update state periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setState(simulatedBlockchain.getState());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleConnection = useCallback(() => {
    const newConnected = !isConnected;
    setIsConnected(newConnected);
    simulatedBlockchain.setConnected(newConnected);
    setState(simulatedBlockchain.getState());
  }, [isConnected]);

  const logEvent = useCallback(async (
    vehicleId: string,
    timestamp: number,
    eventType: string,
    lat: number,
    lon: number,
    severity: string
  ) => {
    try {
      const result = await simulatedBlockchain.logEvent(
        vehicleId,
        timestamp,
        eventType,
        lat,
        lon,
        severity
      );
      setState(simulatedBlockchain.getState());
      return result;
    } catch (error) {
      console.error('Failed to log event:', error);
      throw error;
    }
  }, []);

  const verifyTransaction = useCallback(async (txHash: string): Promise<VerificationResult> => {
    return simulatedBlockchain.verifyTransaction(txHash);
  }, []);

  const getOnChainEvents = useCallback(() => {
    return simulatedBlockchain.getAllEvents();
  }, []);

  return (
    <BlockchainContext.Provider
      value={{
        state,
        isConnected,
        toggleConnection,
        logEvent,
        verifyTransaction,
        getOnChainEvents,
      }}
    >
      {children}
    </BlockchainContext.Provider>
  );
};

export const useBlockchain = () => {
  const context = useContext(BlockchainContext);
  if (!context) {
    throw new Error('useBlockchain must be used within a BlockchainProvider');
  }
  return context;
};
