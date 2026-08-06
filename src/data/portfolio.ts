export const profile = {
  name: 'Lloyd Gene Alcantara',
  shortName: 'Lloyd Alcantara',
  role: 'Full-Stack Software Developer',
  location: 'Davao City, Philippines',
  email: 'alcantaralloydgene@gmail.com',
  phone: '+63 976 118 0334',
  github: 'https://github.com/lloydskie78',
  linkedin: 'https://www.linkedin.com/in/lloyd-alcantara/',
  bio: [
    "I build dependable web products that turn complex operations into clear, useful experiences. My work spans Laravel, Vue, React, Next.js, and Python.",
    "With 6+ years of experience, I enjoy working across product, data, and engineering to ship software that makes a measurable difference.",
  ],
};

export const projects = [
  { title: 'IoM Payroll System', category: 'Fintech / Payroll', description: 'A multi-tenant payroll platform for Isle of Man businesses with ITIP and NI calculations, automated pay runs, PDF payslips, and statutory reporting.', stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL'], image: '/iompayroll.png', href: 'https://payrollmann.com', badge: 'Multi-tenant platform' },
  { title: 'Revel Dashboard', category: 'Analytics / Finance Ops', description: 'A CEO analytics platform that reconciles Shopify, Katana, QuickBooks, GA4, and Richpanel data into revenue, COGS, and KPI views.', stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'], image: '/revel-dash.png', href: 'https://dashboard.revelbikes.com', badge: 'Unified business data' },
  { title: 'CitiHardware E-commerce', category: 'E-commerce', description: 'A commerce platform for hardware retail with inventory management, payment processing, and operational analytics.', stack: ['Laravel', 'Vue.js', 'MySQL', 'Stripe'], image: '/citihardware.jpeg', href: 'https://citihardware.com', badge: 'Retail platform' },
  { title: 'Chozi Real Estate', category: 'Real Estate', description: 'A property-management product with listing, search, and client-management tools.', stack: ['Laravel', 'React', 'MongoDB', 'MySQL'], image: '/chozi.jpeg', href: 'http://chozi.com/', badge: 'Property management' },
  { title: 'VBooks', category: 'Accounting', description: 'Accounting software for Vyde, covering financial reporting, transaction management, and automated bookkeeping workflows.', stack: ['Laravel', 'Vue.js', 'MySQL', 'MongoDB'], image: '/vyde-accounting.png', href: 'https://books.vyde.io/', badge: 'Accounting software' },
  { title: 'AI Transaction Processor', category: 'AI / ML', description: 'An AI-assisted transaction categorization system that reduced manual errors by 65%.', stack: ['Vue.js', 'Python', 'Machine Learning', 'PostgreSQL'], href: 'https://vyde.io', badge: '65% fewer manual errors' },
];

export const experience = [
  { company: 'PayrollMann', initials: 'PM', type: 'Contract', role: 'Full-Stack Developer', dates: '2024 – Present', location: 'Remote · Isle of Man', description: 'Built a multi-tenant payroll platform with ITIP/NI calculations, automated pay runs, and T14/T35 reporting. Implemented tenant isolation and robust reporting workflows.', skills: ['Laravel', 'React', 'PostgreSQL'] },
  { company: 'Revel Bikes', initials: 'RB', type: 'Contract', role: 'Full-Stack Developer', dates: '2024 – Present', location: 'Remote', description: 'Built a leadership analytics product that unifies commerce, accounting, support, and analytics data into reconciled KPI views and month-close snapshots.', skills: ['Next.js', 'TypeScript', 'Data integrations'] },
  { company: 'CitiHardware', initials: 'CH', type: 'Project', role: 'Full-Stack Developer', dates: '2023 – 2024', location: 'Philippines', description: 'Delivered an e-commerce platform for hardware retail, including inventory workflows, payments, and analytics.', skills: ['Laravel', 'Vue.js', 'MySQL'] },
  { company: 'Chozi', initials: 'CZ', type: 'Project', role: 'Full-Stack Developer', dates: '2023', location: 'Remote', description: 'Built a real-estate management platform with property listing, discovery, and customer-management features.', skills: ['Laravel', 'React', 'MongoDB'] },
  { company: 'Vyde (formerly Mazuma)', initials: 'VY', type: 'Full-time', role: 'Software Developer', dates: '2020 – 2023', location: 'Remote · Utah, USA', description: 'Developed VBooks accounting software and AI-powered transaction categorization, reducing manual errors by 65%.', skills: ['Vue.js', 'PHP', 'Python', 'AI integration'] },
];

export const stack = {
  Frontend: ['Vue.js', 'React', 'Next.js', 'JavaScript', 'TypeScript', 'HTML/CSS', 'Tailwind CSS'],
  Backend: ['PHP', 'Laravel', 'Python', 'Django', 'Node.js', 'ASP.NET', 'REST APIs'],
  'Data & Storage': ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'Firebase'],
  'DevOps & Cloud': ['GitHub', 'Docker', 'CI/CD', 'Linux', 'Nginx', 'Vercel', 'Netlify'],
  'AI & Integrations': ['AI/ML Integration', 'Payment Gateways', 'OAuth', 'SEO', 'API Development'],
};

export const resources = {
  'Web development': [['MDN Web Docs', 'The primary reference for HTML, CSS, JavaScript, and browser APIs.'], ['Laravel Documentation', 'Clear framework docs for productive PHP application development.'], ['React Documentation', 'Official references and learning material for modern React.']],
  'Product & engineering': [['Refactoring', 'A durable resource for improving code while keeping behavior stable.'], ['System Design Primer', 'Open-source notes and references for scalable system design.'], ['web.dev', 'Practical guidance for performance, accessibility, and quality.']],
  'AI & data': [['Python Documentation', 'The essential starting point for Python development.'], ['OpenAI Cookbook', 'Examples for practical AI integrations and patterns.'], ['Kaggle Learn', 'Short, hands-on courses for data and machine learning.']],
};

export const services = [
  { title: 'Technical Coaching', price: 'Let\'s talk', description: 'Focused 1:1 guidance on career direction, full-stack engineering, and shipping products.', features: ['1:1 sessions', 'Code & architecture', 'Flexible format'] },
  { title: 'Team Training', price: 'Custom', description: 'Hands-on workshops for teams on modern web development, practical AI, and delivery habits.', features: ['Team workshops', 'Custom curriculum', 'Remote-friendly'] },
  { title: 'Fractional Technical Leadership', price: 'Custom', description: 'Product and engineering direction for teams that need experienced hands without a full-time executive hire.', features: ['Architecture', 'Roadmaps', 'Hiring support'] },
  { title: 'Software Development', price: 'Custom', description: 'End-to-end web application development from an early product idea through a dependable release.', features: ['Web applications', 'Integrations', 'Production delivery'] },
  { title: 'Automation & AI', price: 'Custom', description: 'Practical workflow automations and AI-assisted features designed around the way your team already works.', features: ['Workflow design', 'AI integration', 'Systems integration'] },
  { title: 'Technical Advisory', price: 'Custom', description: 'Clear technical assessment and planning to identify the next highest-leverage work.', features: ['Audits', 'Roadmaps', 'Delivery strategy'] },
];
