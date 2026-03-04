// Blockchain simulation types matching Solidity contract structure

export interface OnChainEvent {
  eventId: string; // bytes32 hash
  vehicleId: string;
  timestamp: number; // Unix timestamp
  eventType: 'BRAKE' | 'HAZARD' | 'ACCIDENT' | 'SPEED_WARNING' | 'PROXIMITY' | 'NORMAL';
  lat: number; // Stored as int256 in contract (multiplied by 1e6)
  lon: number; // Stored as int256 in contract (multiplied by 1e6)
  severity: 1 | 2 | 3; // 1=LOW, 2=MEDIUM, 3=HIGH
}

export interface TransactionReceipt {
  transactionHash: string;
  blockNumber: number;
  blockHash: string;
  gasUsed: number;
  status: 0 | 1; // 0 = failed, 1 = success
  timestamp: Date;
  from: string;
  to: string;
  confirmations: number;
}

export interface BlockchainState {
  isConnected: boolean;
  networkName: string;
  chainId: number;
  currentBlock: number;
  gasPrice: number; // in Gwei
  contractAddress: string;
  accountAddress: string;
  accountBalance: string; // in ETH
}

export interface VerificationResult {
  verified: boolean;
  receipt: TransactionReceipt | null;
  event: OnChainEvent | null;
  error?: string;
}

// Critical event rules matching the requirements
export const isCriticalEvent = (eventType: string, severity: string): boolean => {
  const upperType = eventType.toUpperCase();
  const upperSeverity = severity.toUpperCase();
  
  // ACCIDENT - any severity
  if (upperType === 'ACCIDENT') return true;
  
  // BRAKE with HIGH severity
  if (upperType === 'BRAKE' && upperSeverity === 'HIGH') return true;
  
  // HAZARD with MEDIUM or HIGH severity
  if (upperType === 'HAZARD' && (upperSeverity === 'MEDIUM' || upperSeverity === 'HIGH')) return true;
  
  return false;
};

export const severityToNumber = (severity: string): 1 | 2 | 3 => {
  const upper = severity.toUpperCase();
  if (upper === 'LOW') return 1;
  if (upper === 'MEDIUM') return 2;
  return 3; // HIGH or CRITICAL
};

export const numberToSeverity = (num: number): string => {
  if (num === 1) return 'Low';
  if (num === 2) return 'Medium';
  return 'High';
};
