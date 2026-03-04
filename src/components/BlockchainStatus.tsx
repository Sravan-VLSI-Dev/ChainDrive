import { motion } from 'framer-motion';
import { Signal, SignalZero, Wifi, WifiOff, Blocks, Fuel } from 'lucide-react';
import { useBlockchain } from '@/blockchain/BlockchainContext';
import { truncateHash, formatGasPrice, formatEthBalance } from '@/blockchain/hashUtils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export const BlockchainStatus = () => {
  const { state, isConnected, toggleConnection } = useBlockchain();

  return (
    <TooltipProvider>
      <motion.div
        className="flex items-center gap-3"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Connection Status Button */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleConnection}
              className={`gap-2 transition-all ${
                isConnected 
                  ? 'border-success/50 bg-success/10 hover:bg-success/20' 
                  : 'border-destructive/50 bg-destructive/10 hover:bg-destructive/20'
              }`}
            >
              {isConnected ? (
                <>
                  <Wifi className="w-4 h-4 text-success" />
                  <span className="text-success text-xs font-medium">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-4 h-4 text-destructive" />
                  <span className="text-destructive text-xs font-medium">Disconnected</span>
                </>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Click to {isConnected ? 'disconnect from' : 'connect to'} blockchain</p>
          </TooltipContent>
        </Tooltip>

        {/* Network Info */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all ${
          isConnected ? 'bg-secondary/50' : 'bg-secondary/30 opacity-60'
        }`}>
          {isConnected ? (
            <Signal className="w-4 h-4 text-success status-indicator" />
          ) : (
            <SignalZero className="w-4 h-4 text-muted-foreground" />
          )}
          <span className="text-xs font-medium">{state.networkName}</span>
          <span className="text-xs text-muted-foreground">Chain {state.chainId}</span>
        </div>

        {/* Block Number & Gas */}
        <div className="text-right hidden sm:block">
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="cursor-default">
                <p className="text-sm font-mono text-muted-foreground flex items-center gap-1 justify-end">
                  <Blocks className="w-3 h-3" />
                  Block #{state.currentBlock.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
                  <Fuel className="w-3 h-3" />
                  Gas: {formatGasPrice(state.gasPrice)}
                </p>
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <div className="text-xs space-y-1">
                <p><strong>Contract:</strong> {truncateHash(state.contractAddress)}</p>
                <p><strong>Account:</strong> {truncateHash(state.accountAddress)}</p>
                <p><strong>Balance:</strong> {formatEthBalance(state.accountBalance)}</p>
              </div>
            </TooltipContent>
          </Tooltip>
        </div>
      </motion.div>
    </TooltipProvider>
  );
};
