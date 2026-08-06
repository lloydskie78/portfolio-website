import SectionHeading from './SectionHeading';

const skillCategories = [
  {
    title: 'Frontend',
    skills: ['Vue.js', 'React.js', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['PHP', 'Python', 'Laravel', 'Django', 'ASP.NET', 'Node.js'],
  },
  {
    title: 'Database & Storage',
    skills: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Firebase'],
  },
  {
    title: 'DevOps & Tools',
    skills: ['Git/GitHub', 'Docker', 'CI/CD', 'Linux', 'Nginx', 'Apache'],
  },
  {
    title: 'Mobile & Other',
    skills: ['Vercel', 'Netlify', 'API Development', 'OAuth', 'Payment Gateways', 'AI/ML Integration', 'SEO'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16">
      <SectionHeading index="04" title="skills" />

      <div className="divide-y divide-border border-t border-border">
        {skillCategories.map((category) => (
          <div key={category.title} className="flex flex-col gap-3 py-5 sm:flex-row sm:gap-8">
            <h3 className="section-num w-40 shrink-0 uppercase">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
