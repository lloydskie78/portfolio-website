export const profile = {
  name: 'Lloyd Gene Alcantara',
  shortName: 'Lloyd Alcantara',
  role: 'Full-Stack Software Engineer',
  location: 'Davao City, Philippines',
  email: 'alcantaralloydgene@gmail.com',
  github: 'https://github.com/lloydskie78',
  linkedin: 'https://www.linkedin.com/in/lloyd-alcantara/',
  resume: '/Lloyd_Gene_Alcantara_Resume.pdf',
  bio: [
    'I build payroll and accounting software with Laravel, Python, React and TypeScript.',
    'At PayrollMann, I built a platform that takes teams from timesheets to payslips. At Vyde, I helped accountants spend less time entering bank statements and correcting transactions.',
  ],
};

export const highlights = [
  { value: '6+', label: 'Years in software' },
  { value: '100+', label: 'Employees on PayrollMann' },
  { value: '80+', label: 'Automated payroll tests' },
  { value: '65%', label: 'Fewer classification errors at Vyde' },
];

export const projects = [
  {
    title: 'PayrollMann',
    category: 'Payroll',
    description: 'Teams at 10+ Isle of Man companies use PayrollMann to calculate tax, National Insurance and holiday pay, then generate payslips, bank payment files and statutory reports.',
    stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL'],
    image: '/iompayroll.png',
    href: 'https://payrollmann.com',
    badge: '100+ employees',
  },
  {
    title: 'VBooks',
    category: 'Accounting',
    description: 'I built tools for Vyde to import PDF bank statements directly into a database and show clients their financial reports in a Vue.js dashboard.',
    stack: ['Laravel', 'Vue.js', 'MySQL', 'MongoDB'],
    image: '/vyde-accounting.png',
    href: 'https://books.vyde.io/',
    badge: '40% higher dashboard engagement',
  },
  {
    title: 'Revel Bikes Dashboard',
    category: 'Analytics',
    description: 'I brought Shopify, Katana, QuickBooks, GA4 and Richpanel data into one dashboard so leadership could reconcile revenue and costs at month-end.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    image: '/revel-dash.png',
    href: 'https://dashboard.revelbikes.com',
    badge: '5 data sources',
  },
  {
    title: 'AI Transaction Processor',
    category: 'Applied AI',
    description: 'I built a system that suggests categories for financial transactions at Vyde, reducing manual classification errors by 65%.',
    stack: ['Python', 'Vue.js', 'PostgreSQL'],
    href: 'https://vyde.io',
    badge: 'Vyde',
  },
  {
    title: 'CitiHardware E-commerce',
    category: 'E-commerce',
    description: 'I worked on inventory management, payment processing and sales analytics for a hardware retailer.',
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Stripe'],
    image: '/citihardware.jpeg',
    href: 'https://citihardware.com',
    badge: 'Retail',
  },
  {
    title: 'Chozi Real Estate',
    category: 'Real estate',
    description: 'A property management app where teams can list properties, search available units and manage client records.',
    stack: ['Laravel', 'React', 'MongoDB', 'MySQL'],
    image: '/chozi.jpeg',
    href: 'http://chozi.com/',
    badge: 'Property management',
  },
];

export const repositories = [
  {
    name: 'AI Pull Request Reviewer',
    href: `${profile.github}/AI-Pull-Request-Reviewer`,
    description: 'A GitHub Action that asks Claude to review code changes and keeps the findings in one comment as the pull request evolves.',
    stack: ['Python', 'GitHub Actions', 'Claude'],
  },
  {
    name: 'CustomerHub',
    href: `${profile.github}/CustomerHub`,
    description: 'A customer directory with real-time search, a REST API and a Docker setup for local development.',
    stack: ['Laravel', 'React', 'Elasticsearch'],
  },
  {
    name: 'BahayScout.ph',
    href: `${profile.github}/bahayscout`,
    description: 'A mobile-first property search for the Philippines with map views, verified listings and direct inquiries.',
    stack: ['Next.js', 'Supabase', 'PostGIS'],
  },
];

export const experience = [
  {
    company: 'PayrollMann',
    role: 'Software Engineer',
    dates: 'Feb 2026 – Dec 2026',
    location: 'Isle of Man · Remote',
    summary: 'I built a payroll platform from scratch for 10+ companies and 100+ employees.',
    details: [
      'Automated tax, National Insurance and holiday pay calculations for more than 100 pay runs a year.',
      'Built timesheets, payslips, BACS payment files, statutory reports and subscription billing, with over 80 automated tests.',
      'Kept each company’s records separate and logged every payroll correction and reversal.',
    ],
    skills: ['Laravel', 'PostgreSQL', 'React', 'TypeScript'],
  },
  {
    company: 'Pivotl',
    role: 'Python Developer',
    dates: 'Nov 2025 – Feb 2026',
    location: 'Miami, Florida · Remote',
    summary: 'I built Python workflows and integrations on Microsoft Azure that helped keep three applications at 99% uptime.',
    details: [
      'Worked with QA to validate changes and estimated development work with a five-person Agile team.',
      'Proposed three improvements to simplify administration, including automated user onboarding.',
    ],
    skills: ['Python', 'Microsoft Azure', 'Agile'],
  },
  {
    company: 'Vyde',
    formerName: 'Mazuma Accounting',
    role: 'Software Developer',
    dates: 'Jun 2021 – Nov 2025',
    location: 'Provo, Utah · Remote',
    summary: 'I delivered 50+ systems and custom components for a US accounting firm, including a tool that replaced manual entry of PDF bank statements.',
    details: [
      'Reduced manual classification errors by 65% with AI-assisted transaction categorization.',
      'Built a client reporting dashboard in Vue.js that increased user engagement by 40%.',
      'Worked with three site reliability teams to improve performance and stability.',
    ],
    skills: ['Vue.js', 'PHP', 'Python', 'AI integration'],
  },
  {
    company: 'DecoArts, Inc.',
    role: 'Full Stack Web Developer',
    dates: 'Oct 2020 – Jun 2021',
    location: 'Davao City, Philippines',
    summary: 'As the sole developer, I built an internal store in two weeks for a Chinese New Year sale. It processed more than 500 orders.',
    details: [
      'Cut deployment time from 20 minutes to five across two providers.',
      'Added OAuth and encryption, optimized database storage and integrated repository management into a legacy system.',
    ],
    skills: ['E-commerce', 'CI/CD', 'OAuth'],
  },
  {
    company: 'Infosoft Inc.',
    role: 'Web Developer',
    dates: 'Mar 2020 – Oct 2020',
    location: 'Davao City, Philippines',
    summary: 'I contributed to more than 30 projects on an Australian client’s CRM team.',
    details: [
      'Built websites with HTML, CSS, JavaScript and jQuery, implemented secure authentication and fixed defects before release.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
  },
  {
    company: 'IEkzeed Soft. Dev. Co',
    role: 'Junior Web Developer',
    dates: 'Feb 2020 – Mar 2020',
    location: 'Davao, Davao del Sur',
    summary: 'I worked part-time as a full-stack developer.',
  },
];

export const education = {
  school: 'University of Mindanao',
  degree: 'Bachelor of Science in Information Technology',
  dates: 'Jun 2015 – Oct 2019',
  award: 'Best Capstone Award, 2019',
  certifications: [
    'Database Administration',
    'Introduction to Programming using Java',
    'Software Development Fundamentals',
  ],
  languages: ['Filipino (native)', 'English'],
};

export const stack = {
  'Languages': ['PHP', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  'Web development': ['Laravel', 'React', 'Vue.js', 'Next.js', 'Django', 'Node.js', 'jQuery', 'HTML', 'CSS', 'Tailwind CSS'],
  'Data & search': ['PostgreSQL', 'MySQL', 'MongoDB', 'Elasticsearch', 'PostGIS'],
  'Cloud & DevOps': ['Microsoft Azure', 'Azure Data Factory', 'Synapse', 'Databricks', 'AWS', 'Docker', 'Linux', 'CI/CD'],
  'Engineering': ['REST APIs', 'Test automation', 'System design', 'Performance optimization', 'Agile', 'Scrum'],
  'Tools': ['Git', 'GitHub', 'Jira', 'Postman', 'Claude Code', 'OpenAI Codex', 'GitHub Copilot'],
};

export const resources = {
  'Web development': [['MDN Web Docs', 'The primary reference for HTML, CSS, JavaScript, and browser APIs.'], ['Laravel Documentation', 'Clear framework docs for productive PHP application development.'], ['React Documentation', 'Official references and learning material for modern React.']],
  'Product & engineering': [['Refactoring', 'A durable resource for improving code while keeping behavior stable.'], ['System Design Primer', 'Open-source notes and references for scalable system design.'], ['web.dev', 'Practical guidance for performance, accessibility, and quality.']],
  'AI & data': [['Python Documentation', 'The essential starting point for Python development.'], ['OpenAI Cookbook', 'Examples for practical AI integrations and patterns.'], ['Kaggle Learn', 'Short, hands-on courses for data and machine learning.']],
};

export const services = [
  { title: 'Web Applications', price: 'Custom', description: 'I build tools for work like running payroll, managing orders and reporting financial results.', features: ['Laravel', 'React', 'Vue.js'] },
  { title: 'Automation & AI', price: 'Custom', description: 'I automate repetitive work like importing bank statements and categorizing transactions.', features: ['Python', 'Document processing', 'AI integration'] },
  { title: 'Data Integrations', price: 'Custom', description: 'I connect sales, accounting and support systems so teams can reconcile their numbers in one place.', features: ['REST APIs', 'Microsoft Azure', 'Dashboards'] },
  { title: 'Technical Coaching', price: 'Let\'s talk', description: 'Focused 1:1 guidance on career direction, full-stack engineering, and shipping products.', features: ['1:1 sessions', 'Code & architecture', 'Flexible format'] },
  { title: 'Team Training', price: 'Custom', description: 'Hands-on workshops for teams on modern web development, practical AI, and delivery habits.', features: ['Team workshops', 'Custom curriculum', 'Remote-friendly'] },
  { title: 'Fractional Technical Leadership', price: 'Custom', description: 'Product and engineering direction for teams that need experienced hands without a full-time executive hire.', features: ['Architecture', 'Roadmaps', 'Hiring support'] },
  { title: 'Technical Advisory', price: 'Custom', description: 'Clear technical assessment and planning to identify the next highest-leverage work.', features: ['Audits', 'Roadmaps', 'Delivery strategy'] },
];
