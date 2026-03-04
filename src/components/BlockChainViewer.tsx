import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Block, BlockData, blockChain, VerificationReport, TamperAttempt } from '@/blockchain/blockChain';
import { truncateHash } from '@/blockchain/hashUtils';
import {
  ArrowRight, Box, Shield, ShieldCheck, ShieldAlert,
  ChevronDown, ChevronUp, Clock, AlertTriangle, CheckCircle2, Bug,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';

interface BlockChainViewerProps {
  blocks: Block[];
  isValid: boolean;
  onChainUpdated?: () => void;
}

const severityColor = (severity: string) => {
  switch (severity) {
    case 'Critical': return 'text-destructive';
    case 'High': return 'text-destructive';
    case 'Medium': return 'text-warning';
    default: return 'text-success';
  }
};

const TxRow = ({ tx }: { tx: BlockData }) => (
  <div className="flex items-center justify-between text-[9px] py-0.5">
    <span className="text-foreground">{tx.eventType}</span>
    <span className="text-muted-foreground truncate max-w-[80px]">{tx.vehicleName}</span>
    <span className={severityColor(tx.severity)}>{tx.severity}</span>
  </div>
);

const BlockCard = ({ block, isGenesis, hasAttempt }: { block: Block; isGenesis: boolean; hasAttempt: boolean }) => {
  const [expanded, setExpanded] = useState(false);
  const txCount = block.transactions.length;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`glass-panel p-3 min-w-[230px] max-w-[270px] flex-shrink-0 cursor-pointer transition-colors ${
        hasAttempt
          ? 'border-warning/70 hover:border-warning shadow-[0_0_12px_hsl(var(--warning)/0.3)]'
          : 'hover:border-primary/50'
      }`}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          {hasAttempt ? (
            <AlertTriangle className="w-4 h-4 text-warning" />
          ) : (
            <Box className="w-4 h-4 text-primary" />
          )}
          <span className={`font-mono text-xs font-semibold ${hasAttempt ? 'text-warning' : 'text-primary'}`}>
            #{block.index}
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground">
          {new Date(block.timestamp).toLocaleTimeString()}
        </span>
      </div>

      {/* Block summary */}
      <div className="space-y-1">
        <span className="text-xs font-medium text-foreground">
          {isGenesis ? '🏁 Genesis Block' : `${txCount} transaction${txCount !== 1 ? 's' : ''}`}
        </span>
        {hasAttempt && (
          <span className="block text-[10px] text-warning font-semibold">⚠ TAMPER ATTEMPT BLOCKED</span>
        )}
      </div>

      {/* Hash preview */}
      <div className="mt-2 pt-2 border-t border-border/50">
        <p className="font-mono text-[9px] text-muted-foreground truncate">
          Hash: {truncateHash(block.hash, 8, 6)}
        </p>
      </div>

      {/* Expandable transaction list */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 pt-2 border-t border-border/50 space-y-1">
              <p className="font-mono text-[9px] text-muted-foreground break-all">
                Prev: {truncateHash(block.previousHash, 8, 6)}
              </p>
              <p className="font-mono text-[9px] text-muted-foreground">
                Nonce: {block.nonce}
              </p>
              {txCount > 0 && (
                <div className="mt-1 pt-1 border-t border-border/30 space-y-0.5">
                  <p className="text-[9px] font-semibold text-muted-foreground mb-1">Transactions:</p>
                  {block.transactions.map((tx, i) => (
                    <TxRow key={i} tx={tx} />
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-center mt-1">
        {expanded ? (
          <ChevronUp className="w-3 h-3 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-3 h-3 text-muted-foreground" />
        )}
      </div>
    </motion.div>
  );
};

/* ─── Tamper Dialog ─── */
const TamperDialog = ({ blocks, onTamper }: { blocks: Block[]; onTamper: (idx: number, data: Partial<BlockData>) => void }) => {
  const [targetBlock, setTargetBlock] = useState('1');
  const [injectedEvent, setInjectedEvent] = useState('Accident');
  const [injectedSeverity, setInjectedSeverity] = useState('Critical');
  const [injectedVehicle, setInjectedVehicle] = useState('HACKED-001');

  const available = blocks.filter(b => b.transactions.length > 0);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm" className="gap-1.5">
          <Bug className="w-3.5 h-3.5" />
          Tamper Test
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="w-5 h-5" />
            Attempt to Tamper with Block Data
          </DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground">
          Try to inject fake data into a block. The blockchain will <span className="font-semibold text-foreground">reject the modification</span> and log the attempt as a warning.
        </p>
        <div className="grid gap-3 py-2">
          <div className="grid gap-1.5">
            <Label>Target Block</Label>
            <Select value={targetBlock} onValueChange={setTargetBlock}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {available.map(b => (
                  <SelectItem key={b.index} value={String(b.index)}>
                    Block #{b.index} ({b.transactions.length} txns)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-1.5">
            <Label>Injected Event Type</Label>
            <Input value={injectedEvent} onChange={e => setInjectedEvent(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-1.5">
              <Label>Severity</Label>
              <Select value={injectedSeverity} onValueChange={setInjectedSeverity}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {['Low', 'Medium', 'High', 'Critical'].map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label>Vehicle Name</Label>
              <Input value={injectedVehicle} onChange={e => setInjectedVehicle(e.target.value)} />
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button
              variant="destructive"
              onClick={() => onTamper(Number(targetBlock), {
                eventType: injectedEvent,
                severity: injectedSeverity,
                vehicleName: injectedVehicle,
              })}
            >
              Attempt Tamper
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

/* ─── Main Viewer ─── */
export const BlockChainViewer = ({ blocks, isValid, onChainUpdated }: BlockChainViewerProps) => {
  const pendingCount = blockChain.getPendingCount();
  const [report, setReport] = useState<VerificationReport | null>(null);
  const [tamperAttempts, setTamperAttempts] = useState<TamperAttempt[]>([]);

  const handleVerify = useCallback(() => {
    const r = blockChain.verifyChain();
    setReport(r);
    setTamperAttempts(r.tamperAttempts);
    if (r.valid && r.tamperAttempts.length === 0) {
      toast.success('Blockchain integrity verified — all blocks are valid ✓');
    } else if (r.valid && r.tamperAttempts.length > 0) {
      toast.success('Blockchain integrity intact ✓ — but tamper attempts were detected and blocked.');
    } else {
      toast.error(`Blockchain integrity compromised at Block #${r.failedBlockIndices.join(', #')}!`);
    }
  }, []);

  const handleTamper = useCallback((idx: number, data: Partial<BlockData>) => {
    const success = blockChain.tamperBlock(idx, data);
    if (success) {
      const attempts = blockChain.getTamperAttempts();
      setTamperAttempts(attempts);
      toast.warning(`⚠️ Someone's trying to tamper with Block #${idx} — attempt blocked!`);
      // Chain remains valid
      onChainUpdated?.();
    }
  }, [onChainUpdated]);

  const attemptedBlocks = new Set(tamperAttempts.map(a => a.blockIndex));

  return (
    <div className="glass-panel p-4 space-y-3">
      {/* Tamper attempt warning banner */}
      <AnimatePresence>
        {tamperAttempts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <Alert className="border-warning/60 bg-warning/10">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <AlertTitle className="font-semibold text-warning">⚠ Tamper Attempts Blocked</AlertTitle>
              <AlertDescription className="text-xs space-y-1 mt-1">
                {tamperAttempts.map((a, i) => (
                  <p key={i} className="font-mono text-muted-foreground">
                    {a.message} — {new Date(a.timestamp).toLocaleTimeString()}
                    <span className="text-success ml-2 font-semibold">DATA UNCHANGED</span>
                  </p>
                ))}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Verification failure banner */}
      <AnimatePresence>
        {report && !report.valid && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <Alert variant="destructive" className="border-destructive/60 bg-destructive/10">
              <ShieldAlert className="h-4 w-4" />
              <AlertTitle className="font-semibold">⚠ Blockchain Integrity Compromised</AlertTitle>
              <AlertDescription className="text-xs space-y-1 mt-1">
                {report.details.map((d, i) => (
                  <p key={i} className="font-mono">{d}</p>
                ))}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          <Box className="w-4 h-4 text-primary" />
          Block Chain ({blocks.length} blocks)
        </h3>

        <div className="flex items-center gap-2 flex-wrap">
          {pendingCount > 0 && (
            <span className="text-[10px] font-mono text-warning flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {pendingCount}/10 pending
            </span>
          )}

          {/* Verify button */}
          <Button variant="outline" size="sm" className="gap-1.5 text-xs" onClick={handleVerify}>
            {report?.valid ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            ) : report ? (
              <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
            ) : (
              <Shield className="w-3.5 h-3.5" />
            )}
            Verify Chain
          </Button>

          {/* Tamper test */}
          <TamperDialog blocks={blocks} onTamper={handleTamper} />

          {/* Validity indicator */}
          <div className="flex items-center gap-1.5">
            {isValid ? (
              <ShieldCheck className="w-4 h-4 text-success" />
            ) : (
              <Shield className="w-4 h-4 text-destructive" />
            )}
            <span className={`text-[10px] font-mono ${isValid ? 'text-success' : 'text-destructive'}`}>
              {isValid ? 'VALID' : 'INVALID'}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal scrollable chain */}
      <div className="overflow-x-auto scrollbar-thin pb-2">
        <div className="flex items-center gap-2 min-w-min">
          {blocks.map((block, i) => (
            <div key={block.index} className="flex items-center gap-2">
              <BlockCard block={block} isGenesis={i === 0} hasAttempt={attemptedBlocks.has(block.index)} />
              {i < blocks.length - 1 && (
                <ArrowRight className="w-4 h-4 text-primary/50 flex-shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
