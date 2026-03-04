import { Suspense, lazy, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ArrowDown, Newspaper } from 'lucide-react';
import { FlipWords, StaggeredText } from '@/components/effects/AnimatedText';
import { ParallaxBackground } from '@/components/effects/ParallaxBackground';
import { Button } from '@/components/ui/button';

// Lazy load the 3D scene
const HeroScene = lazy(() => 
  import('@/components/3d/HeroScene').then(module => ({ default: module.HeroScene }))
);

const Scene3DLoader = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="text-center">
      <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
      <p className="text-sm text-muted-foreground font-mono">Initializing blockchain...</p>
    </div>
  </div>
);

interface HeroSectionProps {
  onExplore?: () => void;
  onNewsClick?: () => void;
}

export const HeroSection = ({ onExplore, onNewsClick }: HeroSectionProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Parallax background effects */}
      <ParallaxBackground />

      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<Scene3DLoader />}>
          <HeroScene className="w-full h-full" />
        </Suspense>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Tagline */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
          >
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm">
              <span className="text-xs font-mono text-primary uppercase tracking-wider">
                V2V Blockchain Network
              </span>
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, type: 'spring', stiffness: 80 }}
          >
            <span className="text-primary">Chain</span>
            <span className="text-foreground">Drive</span>
          </motion.h1>

          {/* Flip words */}
          <motion.div
            className="text-2xl md:text-3xl lg:text-4xl font-semibold text-primary mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <FlipWords />
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, type: 'spring', stiffness: 100 }}
          >
            <StaggeredText 
              text="Immutable vehicle event logging powered by blockchain technology. 
                    Secure, transparent, and verifiable V2V communication."
              delay={1.5}
            />
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, type: 'spring', stiffness: 100 }}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden"
              onClick={onExplore}
            >
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <span className="relative z-10">Explore Dashboard</span>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/10 gap-2"
              onClick={onNewsClick}
            >
              <Newspaper className="w-4 h-4" />
              Read Industry News
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <motion.div
          className="flex flex-col items-center gap-2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          onClick={onExplore}
        >
          <span className="text-xs text-muted-foreground font-mono">Scroll to explore</span>
          <ArrowDown className="w-5 h-5 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
};
