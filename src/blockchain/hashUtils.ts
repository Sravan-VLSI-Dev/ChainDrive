// Simulated blockchain hash utilities
// In a real implementation, these would use ethers.js keccak256

// Simple hash function that produces deterministic 64-char hex strings
const simpleHash = (input: string): string => {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  // Create a longer hash by running multiple rounds
  const rounds: number[] = [];
  let current = Math.abs(hash);
  for (let i = 0; i < 8; i++) {
    current = (current * 31337 + i) >>> 0;
    rounds.push(current);
  }
  
  return rounds.map(r => r.toString(16).padStart(8, '0')).join('');
};

// Generate event ID using keccak256 simulation
// eventId = keccak256(vehicleId + timestamp + eventType + lat + lon)
export const generateEventId = (
  vehicleId: string,
  timestamp: number,
  eventType: string,
  lat: number,
  lon: number
): string => {
  const packed = `${vehicleId}${timestamp}${eventType}${Math.round(lat * 1e6)}${Math.round(lon * 1e6)}`;
  return '0x' + simpleHash(packed);
};

// Generate transaction hash
export const generateTransactionHash = (): string => {
  const randomData = `${Date.now()}${Math.random()}${performance.now()}`;
  return '0x' + simpleHash(randomData);
};

// Generate block hash
export const generateBlockHash = (blockNumber: number): string => {
  const blockData = `block${blockNumber}${Date.now()}`;
  return '0x' + simpleHash(blockData);
};

// Generate wallet address
export const generateAddress = (seed?: string): string => {
  const data = seed || `addr${Date.now()}${Math.random()}`;
  const hash = simpleHash(data);
  return '0x' + hash.slice(0, 40);
};

// Truncate hash for display
export const truncateHash = (hash: string, startChars = 10, endChars = 8): string => {
  if (hash.length <= startChars + endChars + 3) return hash;
  return `${hash.slice(0, startChars)}...${hash.slice(-endChars)}`;
};

// Format gas price
export const formatGasPrice = (gwei: number): string => {
  return `${gwei.toFixed(1)} Gwei`;
};

// Format ETH balance
export const formatEthBalance = (balance: string): string => {
  const num = parseFloat(balance);
  return `${num.toFixed(4)} ETH`;
};
