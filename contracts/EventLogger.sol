// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title EventLogger
 * @dev Simple smart contract for logging vehicle events immutably on-chain
 * 
 * This is a REFERENCE implementation for demonstration purposes.
 * In the current Lovable project, this contract is simulated in the frontend.
 * 
 * To deploy this contract on a real blockchain:
 * 1. Install Hardhat: npm install --save-dev hardhat
 * 2. Initialize: npx hardhat init
 * 3. Compile: npx hardhat compile
 * 4. Deploy: npx hardhat run scripts/deploy.js --network <network>
 */
contract EventLogger {
    
    // Severity levels
    uint8 public constant SEVERITY_LOW = 1;
    uint8 public constant SEVERITY_MEDIUM = 2;
    uint8 public constant SEVERITY_HIGH = 3;
    
    // Event struct storing minimal important fields
    struct VehicleEvent {
        bytes32 eventId;      // Unique identifier (keccak256 hash)
        string vehicleId;     // Vehicle identifier
        uint256 timestamp;    // Unix timestamp
        string eventType;     // "BRAKE" | "HAZARD" | "ACCIDENT"
        int256 lat;          // Latitude * 1e6 (for precision)
        int256 lon;          // Longitude * 1e6 (for precision)
        uint8 severity;       // 1=LOW, 2=MEDIUM, 3=HIGH
        bool exists;          // Flag to check if event exists
    }
    
    // Mapping from eventId to VehicleEvent
    mapping(bytes32 => VehicleEvent) private events;
    
    // Array to store all event IDs for enumeration
    bytes32[] private eventIds;
    
    // Mapping from vehicleId to array of eventIds
    mapping(string => bytes32[]) private vehicleEvents;
    
    // Event emitted when a new event is logged
    event EventLogged(
        bytes32 indexed eventId,
        string vehicleId,
        uint256 timestamp,
        string eventType,
        int256 lat,
        int256 lon,
        uint8 severity
    );
    
    // Owner for admin functions
    address public owner;
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev Log a new vehicle event on-chain
     * @param vehicleId The vehicle identifier
     * @param timestamp Unix timestamp of the event
     * @param eventType Type of event ("BRAKE", "HAZARD", "ACCIDENT")
     * @param lat Latitude multiplied by 1e6
     * @param lon Longitude multiplied by 1e6
     * @param severity Severity level (1=LOW, 2=MEDIUM, 3=HIGH)
     * @return eventId The unique identifier for this event
     */
    function logEvent(
        string memory vehicleId,
        uint256 timestamp,
        string memory eventType,
        int256 lat,
        int256 lon,
        uint8 severity
    ) external returns (bytes32) {
        // Validate severity
        require(severity >= SEVERITY_LOW && severity <= SEVERITY_HIGH, "Invalid severity");
        
        // Generate unique event ID
        bytes32 eventId = keccak256(abi.encodePacked(
            vehicleId,
            timestamp,
            eventType,
            lat,
            lon
        ));
        
        // Prevent duplicates
        require(!events[eventId].exists, "Event already logged");
        
        // Store the event
        events[eventId] = VehicleEvent({
            eventId: eventId,
            vehicleId: vehicleId,
            timestamp: timestamp,
            eventType: eventType,
            lat: lat,
            lon: lon,
            severity: severity,
            exists: true
        });
        
        // Add to arrays for enumeration
        eventIds.push(eventId);
        vehicleEvents[vehicleId].push(eventId);
        
        // Emit event
        emit EventLogged(
            eventId,
            vehicleId,
            timestamp,
            eventType,
            lat,
            lon,
            severity
        );
        
        return eventId;
    }
    
    /**
     * @dev Get an event by its ID
     * @param eventId The unique event identifier
     * @return The VehicleEvent struct
     */
    function getEvent(bytes32 eventId) external view returns (
        string memory vehicleId,
        uint256 timestamp,
        string memory eventType,
        int256 lat,
        int256 lon,
        uint8 severity
    ) {
        require(events[eventId].exists, "Event not found");
        VehicleEvent memory evt = events[eventId];
        return (
            evt.vehicleId,
            evt.timestamp,
            evt.eventType,
            evt.lat,
            evt.lon,
            evt.severity
        );
    }
    
    /**
     * @dev Get all event IDs for a specific vehicle
     * @param vehicleId The vehicle identifier
     * @return Array of event IDs
     */
    function getEventsByVehicle(string memory vehicleId) external view returns (bytes32[] memory) {
        return vehicleEvents[vehicleId];
    }
    
    /**
     * @dev Check if an event exists
     * @param eventId The event identifier to check
     * @return True if the event exists
     */
    function eventExists(bytes32 eventId) external view returns (bool) {
        return events[eventId].exists;
    }
    
    /**
     * @dev Get total number of logged events
     * @return The count of events
     */
    function getEventCount() external view returns (uint256) {
        return eventIds.length;
    }
    
    /**
     * @dev Get event ID at a specific index
     * @param index The index in the events array
     * @return The event ID at that index
     */
    function getEventIdAtIndex(uint256 index) external view returns (bytes32) {
        require(index < eventIds.length, "Index out of bounds");
        return eventIds[index];
    }
}
