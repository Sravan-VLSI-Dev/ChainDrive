# ChainDrive V2V - Blockchain Vehicle Data Logger

A real-time vehicle-to-vehicle (V2V) communication simulator with blockchain event logging.

## 🚀 Features

- **Real-time Vehicle Simulation**: 20 vehicles moving around Bangalore with live position updates
- **V2V Communication**: Nearby vehicles receive alerts when events occur
- **Blockchain Event Logging**: Critical events are logged immutably with verification
- **Interactive Map**: Leaflet-based map showing vehicle positions and alerts
- **Dark/Light Theme**: Full theme support for the dashboard

## 🔗 Blockchain Integration

This project includes a **simulated blockchain layer** that mimics Ethereum smart contract behavior:

### Critical Event Rules

Only these events are logged on-chain:
- **ACCIDENT**: Any severity level
- **BRAKE**: HIGH severity only  
- **HAZARD**: MEDIUM or HIGH severity

### Event ID Generation

```javascript
eventId = keccak256(vehicleId + timestamp + eventType + lat + lon)
```

### Verification Flow

1. Events trigger blockchain logging simulation
2. Transaction hash and block number are generated
3. Users can click "Verify" to check transaction status
4. Verified events show ✓ confirmation

## 🏗️ Architecture

```
src/
├── blockchain/
│   ├── types.ts              # Blockchain type definitions
│   ├── hashUtils.ts          # Hash generation utilities
│   ├── simulatedChain.ts     # Simulated blockchain state
│   └── BlockchainContext.tsx # React context provider
├── components/
│   ├── BlockchainStatus.tsx  # Connection status indicator
│   ├── EnhancedBlockchainLogViewer.tsx # Log viewer with verify
│   └── ...
├── hooks/
│   └── useVehicleSimulation.ts # Vehicle + blockchain simulation
└── contracts/
    ├── EventLogger.sol       # Reference Solidity contract
    └── README.md             # Deployment instructions
```

## 📋 Running the Project

### Development Mode

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Using the Dashboard

1. **Select a Vehicle**: Click on a vehicle in the map or list
2. **Trigger Events**: Use the control panel to trigger Brake/Hazard/Accident
3. **View Blockchain Logs**: See events in the log viewer
4. **Verify Transactions**: Click "Verify" on critical events
5. **Toggle Connection**: Click the connection status to simulate disconnection

## 🔐 Blockchain Status Indicator

The header shows real-time blockchain status:
- **Connected** (green): Events can be logged and verified
- **Disconnected** (red): Simulation mode only, no verification

Additional info on hover:
- Contract address
- Account address  
- ETH balance
- Current block number
- Gas price

## 📝 Reference Smart Contract

The `contracts/EventLogger.sol` file contains a Solidity smart contract that could be deployed to a real blockchain. See `contracts/README.md` for deployment instructions using Hardhat.

### Contract Interface

```solidity
function logEvent(
    string vehicleId,
    uint256 timestamp,
    string eventType,
    int256 lat,
    int256 lon,
    uint8 severity
) returns (bytes32 eventId);

function getEvent(bytes32 eventId) view returns (...);
function getEventsByVehicle(string vehicleId) view returns (bytes32[]);
```

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: React Context + Hooks
- **Maps**: Leaflet + React-Leaflet
- **Animations**: Framer Motion
- **Build**: Vite

## 📱 Screenshots

### Dashboard
- Interactive map with vehicle markers
- Real-time blockchain log viewer
- V2V alert feed
- Simulation controls

### Blockchain Features
- Connection status toggle
- Transaction verification
- On-chain vs off-chain event indicators

## 🎯 Demo Flow

For presentations, demonstrate:

1. Start with blockchain connected (green status)
2. Select a vehicle on the map
3. Trigger an ACCIDENT event → appears in logs as "on-chain"
4. Click "Verify" → shows "Verified ✓"
5. Trigger a PROXIMITY event → appears as "off-chain"
6. Toggle connection off → verify buttons disabled
7. Show the Solidity contract in `contracts/EventLogger.sol`

## 📄 License

MIT
