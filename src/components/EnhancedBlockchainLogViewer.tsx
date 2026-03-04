import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Blocks, ExternalLink, Copy, Check, ShieldCheck, ShieldX, Loader2, AlertCircle } from 'lucide-react';
import { BlockchainEvent } from '@/types/vehicle';
import { useBlockchain } from '@/blockchain/BlockchainContext';
import { truncateHash } from '@/blockchain/hashUtils';
import { isCriticalEvent } from '@/blockchain/types';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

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

interface EnhancedBlockchainLogViewerProps {
  events: BlockchainEvent[];
}

interface VerificationState {
  [txHash: string]: 'idle' | 'verifying' | 'verified' | 'failed';
}

export const EnhancedBlockchainLogViewer = ({ events }: EnhancedBlockchainLogViewerProps) => {
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [verificationStates, setVerificationStates] = useState<VerificationState>({});
  const { verifyTransaction, isConnected } = useBlockchain();

  const copyToClipboard = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleVerify = async (txHash: string) => {
    setVerificationStates(prev => ({ ...prev, [txHash]: 'verifying' }));
    
    try {
      const result = await verifyTransaction(txHash);
      setVerificationStates(prev => ({ 
        ...prev, 
        [txHash]: result.verified ? 'verified' : 'failed' 
      }));
    } catch (error) {
      setVerificationStates(prev => ({ ...prev, [txHash]: 'failed' }));
    }
  };

  const getVerificationButton = (event: BlockchainEvent) => {
    const state = verificationStates[event.transactionHash] || 'idle';
    const isOnChain = isCriticalEvent(event.eventType, event.severity);

    if (!isOnChain) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <Badge variant="outline" className="text-xs opacity-50">
              Off-chain
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            <p>Non-critical events are stored locally only</p>
          </TooltipContent>
        </Tooltip>
      );
    }

    switch (state) {
      case 'verifying':
        return (
          <Button size="sm" variant="ghost" disabled className="h-7 px-2">
            <Loader2 className="w-3 h-3 animate-spin mr-1" />
            <span className="text-xs">Verifying...</span>
          </Button>
        );
      case 'verified':
        return (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1 text-success"
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="text-xs font-medium">Verified ✓</span>
          </motion.div>
        );
      case 'failed':
        return (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-1 text-destructive"
          >
            <ShieldX className="w-4 h-4" />
            <span className="text-xs font-medium">Failed</span>
          </motion.div>
        );
      default:
        return (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleVerify(event.transactionHash)}
            disabled={!isConnected}
            className="h-7 px-2 gap-1"
          >
            <ShieldCheck className="w-3 h-3" />
            <span className="text-xs">Verify</span>
          </Button>
        );
    }
  };

  // Separate on-chain and off-chain events
  const onChainEvents = events.filter(e => isCriticalEvent(e.eventType, e.severity));
  const offChainEvents = events.filter(e => !isCriticalEvent(e.eventType, e.severity));

  return (
    <TooltipProvider>
      <div className="glass-panel h-full flex flex-col">
        <div className="p-4 border-b border-border/50 flex items-center gap-3">
          <div className="relative">
            <Blocks className="w-5 h-5 text-primary" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-success rounded-full status-indicator" />
          </div>
          <h2 className="font-semibold text-lg">Blockchain Logs</h2>
          
          <div className="ml-auto flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="default" className="bg-primary/20 text-primary text-xs">
                  {onChainEvents.length} on-chain
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Critical events stored immutably on blockchain</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Badge variant="outline" className="text-xs opacity-70">
                  {offChainEvents.length} off-chain
                </Badge>
              </TooltipTrigger>
              <TooltipContent>
                <p>Non-critical events stored locally</p>
              </TooltipContent>
            </Tooltip>
          </div>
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
                <th className="text-left p-3 font-medium">STATUS</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {events.map((event, index) => {
                  const isOnChain = isCriticalEvent(event.eventType, event.severity);
                  
                  return (
                    <motion.tr
                      key={event.eventId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                      className={`border-b border-border/30 hover:bg-secondary/50 transition-colors ${
                        isOnChain ? '' : 'opacity-60'
                      }`}
                    >
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span className={`font-mono text-xs ${isOnChain ? 'text-primary' : 'text-muted-foreground'}`}>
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
                          {isOnChain && (
                            <Blocks className="w-3 h-3 text-primary opacity-50" />
                          )}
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
                      <td className="p-3">
                        {getVerificationButton(event)}
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
          
          {events.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <Blocks className="w-12 h-12 mb-4 opacity-30" />
              <p className="text-sm">No blockchain events</p>
              <p className="text-xs mt-1">Trigger critical events to create immutable logs</p>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="p-3 border-t border-border/50 flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Blocks className="w-3 h-3 text-primary" />
            <span>On-chain: ACCIDENT (any) | BRAKE (High) | HAZARD (Med+)</span>
          </div>
          <div className="flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            <span>Off-chain: Other events</span>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};
