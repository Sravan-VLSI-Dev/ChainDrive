import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

const projects: Project[] = [
  {
    id: 'chaindrive',
    title: 'ChainDrive V2V',
    description: 'Blockchain-powered vehicle-to-vehicle communication system with immutable event logging.',
    image: '/placeholder.svg',
    techStack: ['React', 'Solidity', 'Ethereum', 'TypeScript'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'defi-dashboard',
    title: 'DeFi Analytics Dashboard',
    description: 'Real-time DeFi protocol analytics with multi-chain support and yield tracking.',
    image: '/placeholder.svg',
    techStack: ['Next.js', 'Web3.js', 'Tailwind', 'GraphQL'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    id: 'nft-marketplace',
    title: 'NFT Marketplace',
    description: 'Decentralized NFT marketplace with lazy minting and cross-chain bridging.',
    image: '/placeholder.svg',
    techStack: ['React', 'IPFS', 'Hardhat', 'Ethers.js'],
    liveUrl: '#',
    repoUrl: '#',
  },
];

interface ProjectItemProps {
  project: Project;
  onHover: (project: Project | null, x: number, y: number) => void;
  onClick: (project: Project) => void;
}

const ProjectItem = ({ project, onHover, onClick }: ProjectItemProps) => {
  return (
    <motion.div
      className="relative py-6 border-b border-border/50 cursor-pointer group"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 100 }}
      onMouseMove={(e) => onHover(project, e.clientX, e.clientY)}
      onMouseLeave={() => onHover(null, 0, 0)}
      onClick={() => onClick(project)}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            {project.description}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-2">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <motion.div
            className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center"
            whileHover={{ scale: 1.1, backgroundColor: 'hsl(var(--primary) / 0.2)' }}
          >
            <ExternalLink className="w-4 h-4 text-primary" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

interface PreviewPanelProps {
  project: Project | null;
  x: number;
  y: number;
}

const PreviewPanel = ({ project, x, y }: PreviewPanelProps) => {
  const springX = useSpring(useMotionValue(x), { stiffness: 300, damping: 30 });
  const springY = useSpring(useMotionValue(y), { stiffness: 300, damping: 30 });

  springX.set(x);
  springY.set(y);

  if (!project) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        left: springX,
        top: springY,
        transform: 'translate(20px, -50%)',
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <Card className="w-64 overflow-hidden bg-card/95 backdrop-blur-xl border-primary/20">
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        <div className="p-4">
          <h4 className="font-semibold text-foreground">{project.title}</h4>
          <div className="flex gap-2 mt-2">
            {project.techStack.slice(0, 2).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10px] rounded-full bg-primary/10 text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
      />
      
      {/* Modal */}
      <motion.div
        className="relative z-10 w-full max-w-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <Card className="overflow-hidden bg-card border-primary/20">
          {/* Image */}
          <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover opacity-50"
            />
            <button
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/50 backdrop-blur-sm
                         flex items-center justify-center text-foreground hover:bg-background/80 transition-colors"
              onClick={onClose}
            >
              ×
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">{project.title}</h2>
            <p className="text-muted-foreground mb-4">{project.description}</p>
            
            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            
            {/* Links */}
            <div className="flex gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground
                             hover:bg-primary/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-primary/30
                             text-primary hover:bg-primary/10 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const [previewPos, setPreviewPos] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleHover = (project: Project | null, x: number, y: number) => {
    setHoveredProject(project);
    setPreviewPos({ x, y });
  };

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
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            Blockchain-powered applications and decentralized solutions.
          </p>
        </motion.div>

        <div className="relative">
          {projects.map((project) => (
            <ProjectItem
              key={project.id}
              project={project}
              onHover={handleHover}
              onClick={setSelectedProject}
            />
          ))}
        </div>

        {/* Hover preview */}
        <PreviewPanel
          project={hoveredProject}
          x={previewPos.x}
          y={previewPos.y}
        />

        {/* Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </section>
  );
};
