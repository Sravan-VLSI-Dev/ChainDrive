# Smart Contract Reference

This folder contains the reference Solidity smart contract for the ChainDrive V2V system.

## Important Note

**The contract in this folder is for REFERENCE and DOCUMENTATION purposes only.**

Since Lovable is a frontend-focused platform, it cannot:
- Compile Solidity code
- Run Hardhat or local blockchain nodes
- Deploy smart contracts

The frontend uses a **simulated blockchain** that mimics the behavior of this contract.

## Contract: EventLogger.sol

A simple smart contract that:
- Stores vehicle events immutably on-chain
- Prevents duplicate events using keccak256 event IDs
- Emits events for off-chain indexing
- Provides getter functions for event retrieval

### Key Functions

```solidity
// Log a new event (returns unique eventId)
function logEvent(
    string memory vehicleId,
    uint256 timestamp,
    string memory eventType,
    int256 lat,
    int256 lon,
    uint8 severity
) external returns (bytes32);

// Get event by ID
function getEvent(bytes32 eventId) external view returns (...);

// Get all events for a vehicle
function getEventsByVehicle(string memory vehicleId) external view returns (bytes32[] memory);
```

### Critical Event Rules

Only these events are logged on-chain:
- **ACCIDENT**: Any severity
- **BRAKE**: HIGH severity only
- **HAZARD**: MEDIUM or HIGH severity

### Event ID Generation

```solidity
eventId = keccak256(abi.encodePacked(vehicleId, timestamp, eventType, lat, lon));
```

## Deploying to a Real Blockchain

If you want to deploy this contract to a real blockchain:

### 1. Setup Hardhat

```bash
mkdir hardhat-project
cd hardhat-project
npm init -y
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npx hardhat init
```

### 2. Copy Contract

Copy `EventLogger.sol` to `hardhat-project/contracts/`

### 3. Configure Network

Edit `hardhat.config.js`:

```javascript
require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.19",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    sepolia: {
      url: process.env.RPC_URL,
      accounts: [process.env.PRIVATE_KEY]
    }
  }
};
```

### 4. Create Deploy Script

Create `scripts/deploy.js`:

```javascript
const hre = require("hardhat");

async function main() {
  const EventLogger = await hre.ethers.getContractFactory("EventLogger");
  const eventLogger = await EventLogger.deploy();
  await eventLogger.waitForDeployment();
  
  console.log("EventLogger deployed to:", await eventLogger.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

### 5. Deploy

```bash
# Start local node
npx hardhat node

# Deploy (in another terminal)
npx hardhat run scripts/deploy.js --network localhost
```

## Integration with External Backend

If you have an external Node.js backend, here's how to integrate:

```javascript
const { ethers } = require("ethers");

// Connect to provider
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// Contract ABI (minimal)
const abi = [
  "function logEvent(string,uint256,string,int256,int256,uint8) returns (bytes32)",
  "function getEvent(bytes32) view returns (string,uint256,string,int256,int256,uint8)",
  "event EventLogged(bytes32 indexed,string,uint256,string,int256,int256,uint8)"
];

const contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, abi, wallet);

// Log an event
async function logEventOnChain(vehicleId, timestamp, eventType, lat, lon, severity) {
  const tx = await contract.logEvent(
    vehicleId,
    timestamp,
    eventType,
    Math.round(lat * 1e6),
    Math.round(lon * 1e6),
    severity
  );
  const receipt = await tx.wait();
  return {
    txHash: receipt.hash,
    blockNumber: receipt.blockNumber
  };
}
```
