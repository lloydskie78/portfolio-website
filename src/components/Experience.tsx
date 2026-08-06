import SectionHeading from './SectionHeading';

const timeline = [
  {
    role: 'Full-Stack Developer',
    company: 'PayrollMann · Isle of Man',
    description: 'Built a multi-tenant payroll platform with ITIP/NI calculations, automated pay runs, and T14/T35 reporting.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Revel Bikes',
    description: 'Built a CEO analytics platform unifying Shopify, Katana, QuickBooks, GA4, and Richpanel into reconciled revenue and KPI views.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'CitiHardware',
    description: 'Delivered an e-commerce platform for hardware retail with inventory management and payment processing.',
  },
  {
    role: 'Full-Stack Developer',
    company: 'Chozi',
    description: 'Built a real estate management platform with property listings, search, and client management.',
  },
  {
    role: 'Software Developer',
    company: 'Vyde (formerly Mazuma) · Utah',
    description: 'Built VBooks accounting software and an AI-powered transaction categorization system that cut manual errors by 65%.',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16">
      <SectionHeading index="03" title="experience" />

      <div className="border-t border-border">
        {timeline.map((item) => (
          <div
            key={`${item.role}-${item.company}`}
            className="flex flex-col gap-1 border-b border-border py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
          >
            <div>
              <h3 className="font-medium">{item.role}</h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
            <span className="section-num shrink-0 sm:text-right">{item.company}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
