import { motion } from 'framer-motion';
import { AlertTriangle, Car, Shield, ExternalLink, TrendingUp, Blocks } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: "India's Motor Insurance Market Enters a Digital Inflection Point",
    summary: 'Real-time driving data is reshaping insurance, highlighting the importance of secure and trustworthy vehicle data for usage-based models.',
    date: 'Nov 2025',
    source: 'Reuters',
    category: 'Insurance',
    icon: Shield,
    link: 'https://www.reuters.com/press-releases/india-motor-insurance-digital-inflection-point-usage-based-models-2025-11-18/',
  },
  {
    id: 2,
    title: 'Blockchain Explained: Beyond Cryptocurrency',
    summary: 'Explains blockchain fundamentals and its potential applications beyond cryptocurrency, including secure data logging for vehicles.',
    date: '2024',
    source: 'Reuters',
    category: 'Blockchain',
    icon: Blocks,
    link: 'https://www.reuters.com/graphics/TECHNOLOGY-BLOCKCHAIN/010070P11GN/',
  },
  {
    id: 3,
    title: 'The First Google Self-Driving Car Accident Makes The Case For V2V',
    summary: 'Shows why V2V communication is critical for accident prevention and cooperative driving between autonomous vehicles.',
    date: 'Mar 2016',
    source: 'Forbes',
    category: 'V2V Safety',
    icon: Car,
    link: 'https://www.forbes.com/sites/samabuelsamid/2016/03/07/the-first-google-self-driving-car-accident-makes-the-case-for-v2v-communications/',
  },
  {
    id: 4,
    title: 'How ACES Trends Are Driving The Future Of Transportation Safety',
    summary: 'Covers connectivity and V2V as part of the ACES (Autonomous, Connected, Electric, Shared) trends transforming mobility.',
    date: 'Jul 2024',
    source: 'Forbes',
    category: 'Mobility',
    icon: TrendingUp,
    link: 'https://www.forbes.com/councils/forbestechcouncil/2024/07/10/how-aces-trends-are-driving-the-future-of-transportation-safety/',
  },
  {
    id: 5,
    title: 'Should Cellphone Use by Drivers Be Illegal?',
    summary: 'While focused on distraction, it highlights broader road safety concerns that V2V systems aim to address through automation.',
    date: 'Jul 2009',
    source: 'NY Times',
    category: 'Road Safety',
    icon: AlertTriangle,
    link: 'https://archive.nytimes.com/roomfordebate.blogs.nytimes.com/2009/07/18/should-cellphone-use-by-drivers-be-illegal/',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 15,
    },
  },
};

export const NewsSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why <span className="text-primary">Blockchain V2V</span> Matters
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-world incidents highlight the critical need for immutable, 
            verifiable vehicle data logging and V2V communication.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {newsItems.map((item) => (
            <motion.a
              key={item.id}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              className="glass-panel p-6 rounded-xl hover:border-primary/30 transition-colors group cursor-pointer block"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                      {item.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.date} • {item.source}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {item.summary}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Read full article</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Problem statement highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass-panel p-8 rounded-2xl border-primary/20"
        >
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-4">
              The Problem We're Solving
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Current vehicle data systems are centralized, mutable, and prone to manipulation. 
              Accident data can be deleted, speed logs can be falsified, and V2V communications 
              lack verification. <span className="text-primary font-medium">ChainDrive</span> uses 
              blockchain technology to create an immutable, transparent, and verifiable record 
              of all vehicle events—ensuring trust, accountability, and safety on the road.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
