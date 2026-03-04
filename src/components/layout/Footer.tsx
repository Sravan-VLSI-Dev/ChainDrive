import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

const socialLinks = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sravan-vlsi-dev', label: 'LinkedIn' },
];

export const Footer = () => {
  return (
    <motion.footer
      className="relative mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-3">
              <span className="text-primary">Chain</span>
              <span className="text-foreground">Drive</span>
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              Blockchain-powered vehicle data logging with immutable event tracking 
              and secure V2V communication.
            </p>
          </div>

          {/* V2V Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">About V2V</h4>
            <p className="text-sm text-muted-foreground max-w-xs">
              Vehicle-to-Vehicle communication enables real-time data exchange 
              between vehicles for enhanced safety and traffic efficiency.
            </p>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center
                             text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border/30">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2024 ChainDrive V2V. All rights reserved.</p>
            <p className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              Ethereum Testnet (Simulated) • Real-time V2V Communication
            </p>
          </div>
        </div>
      </div>

      {/* Background glow */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-32 
                   bg-gradient-radial from-primary/5 to-transparent pointer-events-none"
      />
    </motion.footer>
  );
};
