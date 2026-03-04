import { motion } from 'framer-motion';
import { DraggableTechCards } from '@/components/interactive/DraggableTechCards';
import { Card } from '@/components/ui/card';

interface BentoItemProps {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

const BentoItem = ({ className = '', children, delay = 0 }: BentoItemProps) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
};

export const AboutSection = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About <span className="text-primary">ChainDrive</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A blockchain-powered vehicle data logging system for secure and transparent V2V communication.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
          {/* Main intro card */}
          <BentoItem className="md:col-span-2" delay={0.1}>
            <Card className="h-full p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Decentralized Vehicle Network
                  </h3>
                  <p className="text-muted-foreground">
                    ChainDrive leverages blockchain technology to create an immutable record 
                    of vehicle events, enabling trustless communication between vehicles 
                    and infrastructure. Every critical event is cryptographically secured 
                    and permanently recorded on-chain.
                  </p>
                </div>
                
                <div className="flex gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">20+</div>
                    <div className="text-xs text-muted-foreground">Vehicles</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">1000+</div>
                    <div className="text-xs text-muted-foreground">Events/hr</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">100%</div>
                    <div className="text-xs text-muted-foreground">Immutable</div>
                  </div>
                </div>
              </div>
            </Card>
          </BentoItem>

          {/* Tech stack card */}
          <BentoItem className="row-span-2" delay={0.2}>
            <Card className="h-full p-4 border-primary/20 overflow-y-auto">
              <DraggableTechCards />
            </Card>
          </BentoItem>

          {/* Feature cards */}
          <BentoItem delay={0.3}>
            <Card className="h-full p-6 border-primary/20 bg-gradient-to-br from-emerald-500/5 to-green-500/5">
              <div className="h-full flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center mb-4">
                  <span className="text-success text-lg">🔐</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">Secure by Design</h4>
                <p className="text-sm text-muted-foreground">
                  SHA-256 hashing and Keccak-256 transaction IDs ensure data integrity.
                </p>
              </div>
            </Card>
          </BentoItem>

          <BentoItem delay={0.4}>
            <Card className="h-full p-6 border-primary/20 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
              <div className="h-full flex flex-col">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center mb-4">
                  <span className="text-primary text-lg">⛓️</span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">On-Chain Logging</h4>
                <p className="text-sm text-muted-foreground">
                  Critical events are permanently stored on the blockchain with full traceability.
                </p>
              </div>
            </Card>
          </BentoItem>

          {/* Wide feature card */}
          <BentoItem className="md:col-span-2" delay={0.5}>
            <Card className="h-full p-6 border-primary/20 bg-gradient-to-br from-violet-500/5 to-purple-500/5">
              <div className="flex flex-col md:flex-row gap-6 h-full">
                <div className="flex-1">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                    <span className="text-accent text-lg">📡</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">V2V Communication</h4>
                  <p className="text-sm text-muted-foreground">
                    Real-time vehicle-to-vehicle communication enables instant hazard 
                    warnings and collaborative driving assistance.
                  </p>
                </div>
                <div className="flex-1">
                  <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center mb-4">
                    <span className="text-warning text-lg">⚡</span>
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">Real-Time Processing</h4>
                  <p className="text-sm text-muted-foreground">
                    Sub-second event processing with automatic priority classification 
                    for critical safety events.
                  </p>
                </div>
              </div>
            </Card>
          </BentoItem>
        </div>
      </div>
    </section>
  );
};
