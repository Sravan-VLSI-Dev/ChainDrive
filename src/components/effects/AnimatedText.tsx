import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const words = ['Decentralized', 'Trustless', 'Scalable', 'Secure', 'Immutable'];

interface AnimatedWordProps {
  word: string;
}

const AnimatedWord = ({ word }: AnimatedWordProps) => {
  return (
    <motion.span
      className="inline-block"
      initial={{ rotateX: 90, opacity: 0 }}
      animate={{ rotateX: 0, opacity: 1 }}
      exit={{ rotateX: -90, opacity: 0 }}
      transition={{
        type: 'spring',
        stiffness: 100,
        damping: 20,
      }}
      style={{ perspective: '1000px' }}
    >
      {word}
    </motion.span>
  );
};

export const FlipWords = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[1.2em] overflow-hidden">
      <AnimatePresence mode="wait">
        <AnimatedWord key={words[currentIndex]} word={words[currentIndex]} />
      </AnimatePresence>
    </div>
  );
};

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const StaggeredText = ({ text, className = '', delay = 0 }: StaggeredTextProps) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.03,
        delayChildren: delay,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 150,
        damping: 12,
      },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          variants={letterVariants}
          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
};

interface GlitchTextProps {
  text: string;
  className?: string;
}

export const GlitchText = ({ text, className = '' }: GlitchTextProps) => {
  return (
    <div className={`relative ${className}`}>
      <span className="relative inline-block">
        {text}
        <motion.span
          className="absolute inset-0 text-destructive/50"
          style={{ clipPath: 'inset(45% 0 40% 0)' }}
          animate={{
            x: [0, -2, 2, 0],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
        >
          {text}
        </motion.span>
        <motion.span
          className="absolute inset-0 text-primary/50"
          style={{ clipPath: 'inset(20% 0 60% 0)' }}
          animate={{
            x: [0, 2, -2, 0],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatDelay: 3,
            delay: 0.1,
          }}
        >
          {text}
        </motion.span>
      </span>
    </div>
  );
};
