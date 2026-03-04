import { 
  OnChainEvent, 
  TransactionReceipt, 
  BlockchainState, 
  VerificationResult,
  isCriticalEvent,
  severityToNumber 
} from './types';
import { 
  generateEventId, 
  generateTransactionHash, 
  generateBlockHash,
  generateAddress 
} from './hashUtils';

// Simulated blockchain state
class SimulatedBlockchain {
  private events: Map<string, OnChainEvent> = new Map();
  private receipts: Map<string, TransactionReceipt> = new Map();
  private currentBlock: number = 18234567;
  private gasPrice: number = 25;
  private contractAddress: string;
  private accountAddress: string;
  private accountBalance: string = '99.5432';
  private isConnected: boolean = true;

  constructor() {
    this.contractAddress = generateAddress('eventlogger_contract');
    this.accountAddress = generateAddress('deployer_account');
    
    // Simulate block progression
    setInterval(() => {
      if (this.isConnected) {
        this.currentBlock += 1;
        this.gasPrice = 20 + Math.random() * 15;
      }
    }, 12000); // ~12 second block time like Ethereum
  }

  getState(): BlockchainState {
    return {
      isConnected: this.isConnected,
      networkName: 'Ethereum Testnet (Simulated)',
      chainId: 31337, // Hardhat local chain ID
      currentBlock: this.currentBlock,
      gasPrice: Math.round(this.gasPrice),
      contractAddress: this.contractAddress,
      accountAddress: this.accountAddress,
      accountBalance: this.accountBalance,
    };
  }

  setConnected(connected: boolean): void {
    this.isConnected = connected;
  }

  // Simulate logging event to blockchain
  async logEvent(
    vehicleId: string,
    timestamp: number,
    eventType: string,
    lat: number,
    lon: number,
    severity: string
  ): Promise<{ txHash: string; blockNumber: number; eventId: string } | null> {
    if (!this.isConnected) {
      throw new Error('Blockchain not connected');
    }

    // Check if this is a critical event
    if (!isCriticalEvent(eventType, severity)) {
      return null; // Non-critical events are not logged on-chain
    }

    // Generate event ID
    const eventId = generateEventId(vehicleId, timestamp, eventType, lat, lon);

    // Check for duplicates (like the Solidity contract)
    if (this.events.has(eventId)) {
      throw new Error('Event already logged');
    }

    // Simulate transaction delay
    await new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 200));

    // Create on-chain event
    const onChainEvent: OnChainEvent = {
      eventId,
      vehicleId,
      timestamp,
      eventType: eventType.toUpperCase() as OnChainEvent['eventType'],
      lat: Math.round(lat * 1e6),
      lon: Math.round(lon * 1e6),
      severity: severityToNumber(severity),
    };

    // Generate transaction
    const txHash = generateTransactionHash();
    const blockNumber = this.currentBlock;
    const gasUsed = 45000 + Math.floor(Math.random() * 10000);

    // Create receipt
    const receipt: TransactionReceipt = {
      transactionHash: txHash,
      blockNumber,
      blockHash: generateBlockHash(blockNumber),
      gasUsed,
      status: 1, // Success
      timestamp: new Date(),
      from: this.accountAddress,
      to: this.contractAddress,
      confirmations: 1,
    };

    // Store event and receipt
    this.events.set(eventId, onChainEvent);
    this.receipts.set(txHash, receipt);

    // Deduct gas from balance
    const gasCost = (gasUsed * this.gasPrice) / 1e9;
    this.accountBalance = (parseFloat(this.accountBalance) - gasCost).toFixed(4);

    return { txHash, blockNumber, eventId };
  }

  // Get event by ID
  getEvent(eventId: string): OnChainEvent | null {
    return this.events.get(eventId) || null;
  }

  // Get all events for a vehicle
  getEventsByVehicle(vehicleId: string): OnChainEvent[] {
    return Array.from(this.events.values()).filter(e => e.vehicleId === vehicleId);
  }

  // Verify transaction
  async verifyTransaction(txHash: string): Promise<VerificationResult> {
    if (!this.isConnected) {
      return {
        verified: false,
        receipt: null,
        event: null,
        error: 'Blockchain not connected',
      };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));

    const receipt = this.receipts.get(txHash);
    
    if (!receipt) {
      return {
        verified: false,
        receipt: null,
        event: null,
        error: 'Transaction not found',
      };
    }

    // Update confirmations based on block progression
    receipt.confirmations = this.currentBlock - receipt.blockNumber;

    // Find associated event
    const event = Array.from(this.events.values()).find(e => {
      const eventReceipt = Array.from(this.receipts.entries())
        .find(([hash, r]) => r.transactionHash === txHash);
      return eventReceipt !== undefined;
    }) || null;

    return {
      verified: receipt.status === 1,
      receipt,
      event,
    };
  }

  // Get all stored receipts
  getAllReceipts(): TransactionReceipt[] {
    return Array.from(this.receipts.values());
  }

  // Get all stored events
  getAllEvents(): OnChainEvent[] {
    return Array.from(this.events.values());
  }
}

// Singleton instance
export const simulatedBlockchain = new SimulatedBlockchain();
