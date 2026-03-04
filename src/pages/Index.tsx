import { useState, useEffect, Suspense, lazy, useRef } from 'react';
import { motion } from 'framer-motion';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { NewsSection } from '@/components/sections/NewsSection';
import { StatsBar } from '@/components/StatsBar';
import { AlertFeed } from '@/components/AlertFeed';
import { EnhancedBlockchainLogViewer } from '@/components/EnhancedBlockchainLogViewer';
import { BlockChainViewer } from '@/components/BlockChainViewer';
import { SimulationControls } from '@/components/SimulationControls';
import { VehicleList } from '@/components/VehicleList';
import { useVehicleSimulation } from '@/hooks/useVehicleSimulation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Map, List, Loader2 } from 'lucide-react';

// Lazy load the map component
const VehicleMap = lazy(() => import('@/components/VehicleMap'));

const MapLoadingFallback = () => (
  <div className="h-full w-full rounded-xl flex items-center justify-center glass-panel">
    <div className="text-center">
      <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-2" />
      <p className="text-sm text-muted-foreground">Loading Map...</p>
    </div>
  </div>
);

const Index = () => {
  const [isDark, setIsDark] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [currentSection, setCurrentSection] = useState('home');
  const dashboardRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const newsRef = useRef<HTMLDivElement>(null);

  const {
    vehicles,
    events,
    alerts,
    selectedVehicle,
    setSelectedVehicle,
    isSimulating,
    stats,
    triggerEvent,
    resetSimulation,
    toggleSimulation,
    blocks,
    isChainValid,
    refreshChain,
  } = useVehicleSimulation();

  // Apply theme
  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark);
  }, [isDark]);

  // Ensure hydration is complete
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    if (section === 'dashboard' && dashboardRef.current) {
      dashboardRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'about' && aboutRef.current) {
      aboutRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExplore = () => {
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNewsClick = () => {
    newsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Initializing ChainDrive...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Glassmorphic Navbar */}
      <GlassNavbar
        isDark={isDark}
        onThemeToggle={() => setIsDark(!isDark)}
        onNavigate={handleNavigate}
      />

      {/* Hero Section with 3D */}
      <HeroSection onExplore={handleExplore} onNewsClick={handleNewsClick} />

      {/* News Section - Real-world problems */}
      <div ref={newsRef}>
        <NewsSection />
      </div>

      {/* Dashboard Section */}
      <section ref={dashboardRef} className="py-20 cyber-grid">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Live <span className="text-primary">Dashboard</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Real-time vehicle monitoring and blockchain event logging.
            </p>
          </motion.div>

          {/* Stats Bar */}
          <StatsBar stats={stats} />

          {/* Main Dashboard Content */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Panel - Map & Vehicle List */}
            <motion.div
              className="lg:col-span-8 flex flex-col gap-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Tabs defaultValue="map" className="flex-1 flex flex-col">
                <TabsList className="glass-panel p-1 w-fit">
                  <TabsTrigger value="map" className="gap-2">
                    <Map className="w-4 h-4" />
                    Map View
                  </TabsTrigger>
                  <TabsTrigger value="list" className="gap-2">
                    <List className="w-4 h-4" />
                    Fleet List
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="map" className="flex-1 mt-4 min-h-[400px]">
                  <Suspense fallback={<MapLoadingFallback />}>
                    <VehicleMap
                      vehicles={vehicles}
                      alerts={alerts}
                      selectedVehicle={selectedVehicle}
                      onVehicleSelect={setSelectedVehicle}
                    />
                  </Suspense>
                </TabsContent>

                <TabsContent value="list" className="flex-1 mt-4 min-h-[400px]">
                  <VehicleList
                    vehicles={vehicles}
                    selectedVehicle={selectedVehicle}
                    onVehicleSelect={setSelectedVehicle}
                  />
                </TabsContent>
              </Tabs>

              {/* Block Chain Viewer */}
              <BlockChainViewer
                blocks={blocks}
                isValid={isChainValid}
                onChainUpdated={refreshChain}
              />

              {/* Blockchain Logs */}
              <div className="h-[350px]">
                <EnhancedBlockchainLogViewer events={events} />
              </div>
            </motion.div>

            {/* Right Panel - Controls & Alerts */}
            <motion.div
              className="lg:col-span-4 flex flex-col gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Simulation Controls */}
              <SimulationControls
                vehicles={vehicles}
                selectedVehicle={selectedVehicle}
                isSimulating={isSimulating}
                onTriggerEvent={triggerEvent}
                onToggleSimulation={toggleSimulation}
                onReset={resetSimulation}
              />

              {/* Alert Feed */}
              <div className="flex-1 min-h-[400px]">
                <AlertFeed alerts={alerts} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section at bottom */}
      <div ref={aboutRef}>
        <AboutSection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
