import { motion } from 'framer-motion';
import { Blocks, ExternalLink, Copy, Check } from 'lucide-react';
import { BlockchainEvent } from '@/types/vehicle';
import { format } from 'date-fns';
import { useState } from 'react';

const severityColors = {
  Low: 'text-success',
  Medium: 'text-caution',
  High: 'text-warning',
  Critical: 'text-destructive',
};

const eventTypeColors = {
  Brake: 'bg-caution/20 text-caution',
  Accident: 'bg-destructive/20 text-destructive',
  Hazard: 'bg-warning/20 text-warning',
  SpeedWarning: 'bg-caution/20 text-caution',
  Proximity: 'bg-primary/20 text-primary',
  Normal: 'bg-success/20 text-success',
};

interface BlockchainLogViewerProps {
  events: BlockchainEvent[];
}

export const BlockchainLogViewer = ({ events }: BlockchainLogViewerProps) => {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const truncateHash = (hash: string) => {
    return `${hash.slice(0, 10)}...${hash.slice(-8)}`;
  };

  return (
    <div className="glass-panel h-full flex flex-col">
      <div className="p-4 border-b border-border/50 flex items-center gap-3">
        <div className="relative">
          <Blocks className="w-5 h-5 text-primary" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full status-indicator" />
        </div>
        <h2 className="font-semibold text-lg">Blockchain Logs</h2>
        <span className="ml-auto text-xs text-muted-foreground bg-secondary px-2 py-1 rounded-full font-mono">
          {events.length} txns
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <table className="w-full">
          <thead className="sticky top-0 bg-card border-b border-border/50">
            <tr className="text-xs text-muted-foreground">
              <th className="text-left p-3 font-medium">TX HASH</th>
              <th className="text-left p-3 font-medium">VEHICLE</th>
              <th className="text-left p-3 font-medium">EVENT</th>
              <th className="text-left p-3 font-medium">SEVERITY</th>
              <th className="text-left p-3 font-medium">BLOCK</th>
              <th className="text-left p-3 font-medium">TIME</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event, index) => (
              <motion.tr
                key={event.eventId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="border-b border-border/30 hover:bg-secondary/50 transition-colors"
              >
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-primary">
                      {truncateHash(event.transactionHash)}
                    </span>
                    <button
                      onClick={() => copyToClipboard(event.transactionHash)}
                      className="p-1 hover:bg-secondary rounded transition-colors"
                    >
                      {copiedHash === event.transactionHash ? (
                        <Check className="w-3 h-3 text-success" />
                      ) : (
                        <Copy className="w-3 h-3 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </td>
                <td className="p-3">
                  <div>
                    <p className="text-sm font-medium">{event.vehicleName}</p>
                    <p className="text-xs text-muted-foreground">{event.vehicleId}</p>
                  </div>
                </td>
                <td className="p-3">
                  <span className={`text-xs px-2 py-1 rounded-full ${eventTypeColors[event.eventType]}`}>
                    {event.eventType}
                  </span>
                </td>
                <td className="p-3">
                  <span className={`text-xs font-medium ${severityColors[event.severity]}`}>
                    {event.severity}
                  </span>
                </td>
                <td className="p-3">
                  <span className="font-mono text-xs text-muted-foreground">
                    #{event.blockNumber.toLocaleString()}
                  </span>
                </td>
                <td className="p-3">
                  <span className="text-xs text-muted-foreground">
                    {format(event.timestamp, 'MMM dd, HH:mm:ss')}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        
        {events.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
            <Blocks className="w-12 h-12 mb-4 opacity-30" />
            <p className="text-sm">No blockchain events</p>
            <p className="text-xs mt-1">Trigger events to create immutable logs</p>
          </div>
        )}
      </div>
    </div>
  );
};
