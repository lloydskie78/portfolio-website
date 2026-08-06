import Image from 'next/image';

const stats = [
  { value: '6+ yrs', label: 'shipping' },
  { value: '50+', label: 'projects' },
  { value: '4', label: 'companies' },
  { value: '100%', label: 'client satisfaction' },
];

const socialLinks = [
  { label: 'github', href: 'https://github.com/lloydskie78', external: true },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/lloyd-alcantara/', external: true },
  { label: 'email', href: 'mailto:alcantaralloydgene@gmail.com', external: false },
  { label: 'phone', href: 'tel:+639761180334', external: false },
];

const Intro = () => {
  return (
    <section id="home" className="pt-14 pb-16 lg:pt-24">
      <div className="grid gap-10 sm:grid-cols-[auto_1fr] sm:items-start">
        <div className="dot-grid relative h-40 w-40 shrink-0 overflow-hidden rounded-lg border border-border sm:h-48 sm:w-48">
          <Image
            src="/personal_pic.jpg"
            alt="Lloyd Alcantara"
            fill
            priority
            className="object-cover grayscale contrast-125"
          />
        </div>

        <div>
          <h1 className="font-pixel text-3xl sm:text-4xl">Lloyd Alcantara</h1>

          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            I&apos;m a full-stack software developer based in Davao City, Philippines. I build
            modern web apps with Vue.js, React.js, PHP, and Python, and these days I&apos;m
            focused on AI-powered solutions.
          </p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            With 6+ years of experience, I love turning complex problems into scalable
            applications that drive real business growth.
          </p>

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 section-num">
            {socialLinks.map((link, index) => (
              <span key={link.href} className="flex items-center gap-4">
                <a
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="transition-colors hover:text-ink"
                >
                  {link.label}
                  {link.external ? ' ↗' : ''}
                </a>
                {index < socialLinks.length - 1 && <span className="text-border">/</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 border-t border-l border-border sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="border-r border-b border-border p-4">
            <div className="font-pixel text-xl">{stat.value}</div>
            <div className="section-num mt-1 uppercase">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Intro;
