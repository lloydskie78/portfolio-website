'use client';

import { motion } from 'framer-motion';
import { Code, Zap, Users, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';

const highlights = [
  {
    icon: Code,
    title: 'Full Stack Development',
    description: '6+ years of experience building end-to-end web applications',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Improved user engagement by 40% through strategic optimizations',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Led cross-functional teams in multiple successful projects',
  },
  {
    icon: Award,
    title: 'Problem Solving',
    description: 'Reduced system errors by 65% with innovative AI solutions',
  },
];

const About = () => {
  return (
    <section id="about" className="py-16">
      <SectionHeading index="01" title="about" />

      <div className="grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="space-y-5 leading-relaxed text-muted"
        >
          <p>
            Hello! I am <strong className="text-ink">Lloyd Gene Alcantara</strong>, a
            dedicated Software Developer based in Davao City, Philippines. With over 5 years
            of professional experience, I specialize in creating innovative web applications
            that solve real-world problems.
          </p>
          <p>
            My journey began at the <strong className="text-ink">University of Mindanao</strong>,
            where I developed a solid foundation in computer science principles. Since then, I
            have worked with leading companies including{' '}
            <strong className="text-ink">Vyde (formerly Mazuma)</strong> in Utah, where I
            contributed to AI-powered transaction processing systems.
          </p>
          <p>
            I am passionate about leveraging cutting-edge technologies like{' '}
            <strong className="text-ink">Vue.js</strong>,{' '}
            <strong className="text-ink">React.js</strong>,{' '}
            <strong className="text-ink">PHP</strong>, and{' '}
            <strong className="text-ink">Python</strong> to build scalable solutions that
            drive business growth and enhance user experiences. My expertise spans both
            frontend and backend development, with a keen focus on performance optimization
            and user-centric design.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          {highlights.map((item) => (
            <div
              key={item.title}
              className="card flex items-start gap-4 p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border">
                <item.icon size={18} className="text-ink" />
              </div>
              <div>
                <h3 className="font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
