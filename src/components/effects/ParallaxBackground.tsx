import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export const ParallaxBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const layer1Y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const layer2Y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const layer3Y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const layer4Y = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
    >
      {/* Layer 1 - Deep background grid */}
      <motion.div
        className="absolute inset-0"
        style={{ y: layer1Y }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary) / 0.05) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary) / 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </motion.div>

      {/* Layer 2 - Mid-level data streams */}
      <motion.div
        className="absolute inset-0"
        style={{ y: layer2Y }}
      >
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`stream-${i}`}
            className="absolute w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
            style={{
              left: `${10 + i * 12}%`,
              height: '150%',
              top: '-25%',
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Layer 3 - Floating hash particles */}
      <motion.div
        className="absolute inset-0"
        style={{ y: layer3Y }}
      >
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`hash-${i}`}
            className="absolute text-[8px] font-mono text-primary/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 0.3, 0],
              y: [-20, 20],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          >
            0x{Math.random().toString(16).slice(2, 10)}
          </motion.div>
        ))}
      </motion.div>

      {/* Layer 4 - Network connection lines */}
      <motion.div
        className="absolute inset-0"
        style={{ y: layer4Y }}
      >
        <svg className="absolute inset-0 w-full h-full opacity-10">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[...Array(5)].map((_, i) => (
            <motion.line
              key={`line-${i}`}
              x1={`${i * 20}%`}
              y1="0%"
              x2={`${100 - i * 15}%`}
              y2="100%"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: i * 0.8,
                ease: 'easeInOut',
              }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Radial glow overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center top, hsl(var(--primary) / 0.08) 0%, transparent 60%)',
        }}
      />
    </div>
  );
};
