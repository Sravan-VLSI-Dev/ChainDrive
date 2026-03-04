import { generateTransactionHash } from './hashUtils';

export interface BlockData {
  vehicleId: string;
  vehicleName: string;
  eventType: string;
  severity: string;
  lat: number;
  lng: number;
  txHash: string;
  timestamp?: number;
  speed?: number;
  brakingForce?: number;
}

export interface Block {
  index: number;
  timestamp: number;
  transactions: BlockData[];
  previousHash: string;
  hash: string;
  nonce: number;
}

const BLOCK_SIZE = 10;

// Deterministic hash combining block contents
const computeBlockHash = (index: number, timestamp: number, transactions: BlockData[], previousHash: string, nonce: number): string => {
  const input = `${index}${timestamp}${JSON.stringify(transactions)}${previousHash}${nonce}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  const rounds: number[] = [];
  let current = Math.abs(hash);
  for (let i = 0; i < 8; i++) {
    current = (current * 31337 + i) >>> 0;
    rounds.push(current);
  }
  return '0x' + rounds.map(r => r.toString(16).padStart(8, '0')).join('');
};

export interface TamperAttempt {
  blockIndex: number;
  timestamp: number;
  injectedData: Partial<BlockData>;
  message: string;
}

export interface VerificationReport {
  valid: boolean;
  failedBlockIndices: number[];
  details: string[];
  tamperAttempts: TamperAttempt[];
}

class BlockChain {
  private chain: Block[] = [];
  private pendingTransactions: BlockData[] = [];
  private tamperAttempts: TamperAttempt[] = [];

  constructor() {
    this.chain.push(this.createGenesisBlock());
  }

  private createGenesisBlock(): Block {
    const timestamp = Date.now();
    const genesisTransaction: BlockData = {
      vehicleId: 'SYSTEM',
      vehicleName: 'ChainDrive V2V',
      eventType: 'Genesis',
      severity: 'Info',
      lat: 0,
      lng: 0,
      txHash: '0x0000000000000000000000000000000000000000000000000000000000000000',
      timestamp,
    };
    const transactions = [genesisTransaction];
    const hash = computeBlockHash(0, timestamp, transactions, '0x0', 0);
    return { index: 0, timestamp, transactions, previousHash: '0x0', hash, nonce: 0 };
  }

  getLatestBlock(): Block {
    return this.chain[this.chain.length - 1];
  }

  addTransaction(data: BlockData): { mined: boolean; block?: Block } {
    // Enrich with timestamp if not present
    if (!data.timestamp) {
      data.timestamp = Date.now();
    }
    this.pendingTransactions.push(data);

    if (this.pendingTransactions.length >= BLOCK_SIZE) {
      const block = this.mineBlock();
      return { mined: true, block };
    }
    return { mined: false };
  }

  private mineBlock(): Block {
    const prev = this.getLatestBlock();
    const index = prev.index + 1;
    const timestamp = Date.now();
    const nonce = Math.floor(Math.random() * 100000);
    const transactions = [...this.pendingTransactions];
    const hash = computeBlockHash(index, timestamp, transactions, prev.hash, nonce);
    const block: Block = { index, timestamp, transactions, previousHash: prev.hash, hash, nonce };
    this.chain.push(block);
    this.pendingTransactions = [];
    return block;
  }

  getPendingTransactions(): BlockData[] {
    return [...this.pendingTransactions];
  }

  getPendingCount(): number {
    return this.pendingTransactions.length;
  }

  getChain(): Block[] {
    return [...this.chain];
  }

  getLength(): number {
    return this.chain.length;
  }

  /** Full chain verification with per-block failure reporting */
  verifyChain(): VerificationReport {
    const failedBlockIndices: number[] = [];
    const details: string[] = [];

    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      if (current.previousHash !== previous.hash) {
        failedBlockIndices.push(i);
        details.push(`Block #${i}: previousHash mismatch (expected ${previous.hash.slice(0, 14)}…)`);
      }

      const recomputed = computeBlockHash(current.index, current.timestamp, current.transactions, current.previousHash, current.nonce);
      if (current.hash !== recomputed) {
        if (!failedBlockIndices.includes(i)) failedBlockIndices.push(i);
        details.push(`Block #${i}: hash mismatch — data has been tampered with`);
      }
    }

    // Also verify genesis block hash integrity
    const genesis = this.chain[0];
    const genesisRecomputed = computeBlockHash(genesis.index, genesis.timestamp, genesis.transactions, genesis.previousHash, genesis.nonce);
    if (genesis.hash !== genesisRecomputed) {
      failedBlockIndices.unshift(0);
      details.unshift('Block #0 (Genesis): hash mismatch — genesis data tampered');
    }

    return {
      valid: failedBlockIndices.length === 0,
      failedBlockIndices,
      details,
      tamperAttempts: [...this.tamperAttempts],
    };
  }

  isValid(): boolean {
    return this.verifyChain().valid;
  }

  /** Attempt to tamper with a block — BLOCKED, logs a warning instead */
  tamperBlock(blockIndex: number, injectedData: Partial<BlockData>): boolean {
    if (blockIndex < 0 || blockIndex >= this.chain.length) return false;
    const block = this.chain[blockIndex];
    if (block.transactions.length === 0) return false;

    // DO NOT modify the block data — tampering is blocked
    const attempt: TamperAttempt = {
      blockIndex,
      timestamp: Date.now(),
      injectedData,
      message: `⚠️ Someone's trying to tamper with Block #${blockIndex}`,
    };
    this.tamperAttempts.push(attempt);
    console.warn(attempt.message);
    // Chain integrity remains intact
    return true;
  }

  getTamperAttempts(): TamperAttempt[] {
    return [...this.tamperAttempts];
  }
}

export const blockChain = new BlockChain();
