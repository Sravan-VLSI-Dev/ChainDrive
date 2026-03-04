import { motion } from 'framer-motion';
import { Blocks, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BlockchainStatus } from '@/components/BlockchainStatus';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export const Header = ({ isDark, onThemeToggle }: HeaderProps) => {
  return (
    <motion.header
      className="glass-panel px-6 py-4 flex items-center justify-between"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent pulse-glow">
            <Blocks className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-card" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-primary">Chain</span>Drive
          </h1>
          <p className="text-xs text-muted-foreground">
            Blockchain Vehicle Data Logger with V2V
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Blockchain Connection Status */}
        <BlockchainStatus />
        
        <Button
          variant="outline"
          size="icon"
          onClick={onThemeToggle}
          className="rounded-full"
        >
          {isDark ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </Button>
      </div>
    </motion.header>
  );
};
