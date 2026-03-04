import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Blocks, Sun, Moon, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BlockchainStatus } from '@/components/BlockchainStatus';

interface GlassNavbarProps {
  isDark: boolean;
  onThemeToggle: () => void;
  onNavigate?: (section: string) => void;
}

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'about', label: 'About' },
];

export const GlassNavbar = ({ isDark, onThemeToggle, onNavigate }: GlassNavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (section: string) => {
    onNavigate?.(section);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      >
        <nav className="max-w-7xl mx-auto px-4 py-3 rounded-2xl bg-card/60 backdrop-blur-xl border border-border/50 shadow-lg">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleNavigate('home')}
            >
              <div className="relative">
                <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent pulse-glow">
                  <Blocks className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-success rounded-full border-2 border-card" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">
                  <span className="text-primary">Chain</span>
                  <span className="text-foreground">Drive</span>
                </h1>
              </div>
            </motion.div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground
                             rounded-lg hover:bg-primary/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleNavigate(link.id)}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>

            {/* Right side controls */}
            <div className="flex items-center gap-3">
              {/* Blockchain Status - Hidden on mobile */}
              <div className="hidden sm:block">
                <BlockchainStatus />
              </div>

              {/* Theme toggle */}
              <Button
                variant="outline"
                size="icon"
                onClick={onThemeToggle}
                className="rounded-full border-border/50 bg-card/50 hover:bg-primary/10"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: isDark ? 0 : 180 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  {isDark ? (
                    <Sun className="w-4 h-4 text-primary" />
                  ) : (
                    <Moon className="w-4 h-4 text-primary" />
                  )}
                </motion.div>
              </Button>

              {/* Mobile menu button */}
              <Button
                variant="outline"
                size="icon"
                className="md:hidden rounded-full border-border/50 bg-card/50"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-4 h-4" />
                  ) : (
                    <Menu className="w-4 h-4" />
                  )}
                </motion.div>
              </Button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu panel */}
            <motion.nav
              className="absolute top-20 left-4 right-4 p-4 rounded-2xl bg-card/95 backdrop-blur-xl 
                         border border-border/50 shadow-2xl"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <div className="space-y-2">
                {navLinks.map((link, index) => (
                  <motion.button
                    key={link.id}
                    className="w-full px-4 py-3 text-left text-foreground font-medium 
                               rounded-xl hover:bg-primary/10 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, type: 'spring' }}
                    onClick={() => handleNavigate(link.id)}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              {/* Mobile blockchain status */}
              <div className="mt-4 pt-4 border-t border-border/50">
                <BlockchainStatus />
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
