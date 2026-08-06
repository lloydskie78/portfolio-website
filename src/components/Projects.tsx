'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ExternalLink, Github, Users, Zap, Globe, Database, X, Calculator, LineChart } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Projects = () => {
  const projects = [
    {
      title: 'IoM Payroll System',
      description: 'Built a multi-tenant payroll platform for Isle of Man businesses with ITIP and NI calculations, automated pay runs, PDF payslips, and T14/T35 reporting, secured by database-level tenant isolation.',
      tech: ['Laravel', 'React', 'TypeScript', 'Tailwind', 'PostgreSQL'],
      category: 'Fintech / Payroll',
      icon: Calculator,
      link: 'https://payrollmann.com',
      github: '',
      image: '/iompayroll.png',
    },
    {
      title: 'Revel Dashboard',
      description: 'Built a CEO analytics platform that unifies Shopify, Katana, QuickBooks, GA4, and Richpanel into reconciled revenue, COGS, and KPI views, with immutable month-close snapshots and a range-aggregation layer for YTD reporting.',
      tech: ['Next.js', 'TypeScript', 'React', 'Prisma', 'PostgreSQL', 'Tailwind', 'Inngest', 'Recharts'],
      category: 'Analytics / Finance Ops',
      icon: LineChart,
      link: 'https://dashboard.revelbikes.com',
      github: '',
      image: '/revel-dash.png',
    },
    {
      title: 'CitiHardware E-commerce Platform',
      description: 'Developed a comprehensive e-commerce solution for hardware retail with inventory management, payment processing, and analytics dashboard.',
      tech: ['Laravel', 'Vue.js', 'MySQL', 'Stripe API'],
      category: 'E-commerce',
      icon: Globe,
      link: 'https://citihardware.com',
      github: '',
      image: '/citihardware.jpeg',
    },
    {
      title: 'Chozi Real Estate App',
      description: 'Built a comprehensive real estate management platform with property listings, search functionality, and client management features.',
      tech: ['Laravel', 'React', 'Tailwind', 'MongoDB', 'MySQL'],
      category: 'Real Estate',
      icon: Users,
      link: 'http://chozi.com/',
      github: '',
      image: '/chozi.jpeg',
    },
    {
      title: 'VBooks Accounting Software',
      description: 'Developed comprehensive accounting software for Vyde with financial reporting, transaction management, and automated bookkeeping capabilities.',
      tech: ['Laravel', 'Vue.js', 'Tailwind', 'MySQL', 'MongoDB'],
      category: 'Accounting',
      icon: Database,
      link: 'https://books.vyde.io/',
      github: '',
      image: '/vyde-accounting.png',
    },
    {
      title: 'Vyde AI Transaction Processor',
      description: 'Engineered AI-powered transaction categorization system that reduced manual errors by 65% and processed thousands of financial transactions daily.',
      tech: ['Vue.js', 'Python', 'Machine Learning', 'PostgreSQL'],
      category: 'AI/ML',
      icon: Zap,
      link: 'https://vyde.io',
      github: '',
      image: '/api/placeholder/600/400',
    },
  ];

  const categories = ['All', 'AI/ML', 'E-commerce', 'Real Estate', 'Accounting', 'Fintech / Payroll', 'Analytics / Finance Ops'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-16">
      <SectionHeading index="02" title="projects" />

      {/* Category Filter */}
      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`tag transition-colors ${
              selectedCategory === category
                ? 'border-ink bg-ink text-paper'
                : 'hover:border-ink hover:text-ink'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="card overflow-hidden"
          >
            {/* Project Image/Icon */}
            <div
              className="group relative h-44 cursor-pointer overflow-hidden border-b border-border bg-subtle/5"
              onClick={() => {
                if (project.image && project.image !== '/api/placeholder/600/400') {
                  setSelectedImage(project.image);
                }
              }}
            >
              {project.image && project.image !== '/api/placeholder/600/400' ? (
                <>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover grayscale transition-all duration-300 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/0 transition-colors duration-300 group-hover:bg-ink/30">
                    <span className="text-sm font-medium text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Click to view
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <project.icon size={40} className="text-muted" />
                </div>
              )}
              <div className="absolute top-3 right-3">
                <span className="tag bg-paper">{project.category}</span>
              </div>
            </div>

            {/* Project Content */}
            <div className="p-6">
              <h3 className="font-medium text-lg">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

              {/* Tech Stack */}
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-5 flex items-center gap-3">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-solid text-sm"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn text-sm"
                  >
                    <Github size={14} />
                    Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Image Modal/Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="relative mx-4 max-h-[90vh] w-full max-w-7xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close modal"
                className="absolute -top-12 right-0 z-10 p-2 text-white transition-colors hover:text-gray-300"
              >
                <X size={32} />
              </button>
              <div className="relative h-[90vh] w-full overflow-hidden rounded-lg bg-gray-900/50">
                <Image
                  src={selectedImage}
                  alt="Project preview"
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
