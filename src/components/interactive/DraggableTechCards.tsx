import { motion, Reorder } from 'framer-motion';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { 
  Code2, 
  Shield, 
  Network, 
  Lock, 
  Database, 
  Cpu 
} from 'lucide-react';

interface TechCardData {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const techCards: TechCardData[] = [
  {
    id: 'solidity',
    title: 'Solidity',
    icon: <Code2 className="w-6 h-6" />,
    description: 'Smart contract development',
    color: 'from-violet-500/20 to-purple-500/20',
  },
  {
    id: 'web3',
    title: 'Web3',
    icon: <Network className="w-6 h-6" />,
    description: 'Blockchain integration',
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'cryptography',
    title: 'Cryptography',
    icon: <Lock className="w-6 h-6" />,
    description: 'Secure hashing & signatures',
    color: 'from-emerald-500/20 to-green-500/20',
  },
  {
    id: 'smart-contracts',
    title: 'Smart Contracts',
    icon: <Shield className="w-6 h-6" />,
    description: 'Automated agreements',
    color: 'from-amber-500/20 to-orange-500/20',
  },
  {
    id: 'ipfs',
    title: 'IPFS',
    icon: <Database className="w-6 h-6" />,
    description: 'Decentralized storage',
    color: 'from-rose-500/20 to-pink-500/20',
  },
  {
    id: 'evm',
    title: 'EVM',
    icon: <Cpu className="w-6 h-6" />,
    description: 'Virtual machine execution',
    color: 'from-indigo-500/20 to-blue-500/20',
  },
];

const DraggableTechCard = ({ card }: { card: TechCardData }) => {
  return (
    <Reorder.Item
      value={card}
      id={card.id}
      className="cursor-grab active:cursor-grabbing"
      whileDrag={{
        scale: 1.05,
        boxShadow: '0 10px 30px rgba(0, 212, 255, 0.3)',
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 25,
      }}
    >
      <Card
        className={`p-4 bg-gradient-to-br ${card.color} border-primary/20 backdrop-blur-sm 
                    hover:border-primary/40 transition-colors`}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            {card.icon}
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{card.title}</h4>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </div>
        </div>
      </Card>
    </Reorder.Item>
  );
};

export const DraggableTechCards = () => {
  const [cards, setCards] = useState(techCards);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Tech Stack</h3>
        <span className="text-xs text-muted-foreground">Drag to reorder</span>
      </div>
      
      <Reorder.Group
        axis="y"
        values={cards}
        onReorder={setCards}
        className="space-y-3"
      >
        {cards.map((card) => (
          <DraggableTechCard key={card.id} card={card} />
        ))}
      </Reorder.Group>
    </div>
  );
};
