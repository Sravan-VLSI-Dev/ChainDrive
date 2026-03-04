import { Html, useProgress } from '@react-three/drei';
import { motion } from 'framer-motion';

export const CanvasLoader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Blockchain-style loading animation */}
        <div className="relative w-16 h-16">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="absolute w-4 h-4 bg-primary rounded-sm"
              style={{
                left: '50%',
                top: `${index * 20}px`,
                marginLeft: '-8px',
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: index * 0.2,
                ease: 'easeInOut',
              }}
            />
          ))}
          
          {/* Connecting lines */}
          {[0, 1].map((index) => (
            <motion.div
              key={`line-${index}`}
              className="absolute w-0.5 h-4 bg-primary/50"
              style={{
                left: '50%',
                top: `${16 + index * 20}px`,
                marginLeft: '-1px',
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: index * 0.3 + 0.1,
              }}
            />
          ))}
        </div>

        {/* Progress text */}
        <div className="text-center">
          <p className="text-sm font-mono text-primary">
            {progress.toFixed(0)}%
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Loading blockchain...
          </p>
        </div>
      </motion.div>
    </Html>
  );
};
