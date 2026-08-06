import { Github, Linkedin, Mail } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/lloydskie78', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/lloyd-alcantara/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:alcantaralloydgene@gmail.com', label: 'Email' },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="section-num">
          © {new Date().getFullYear()} Lloyd Gene Alcantara
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-muted transition-colors hover:text-ink"
            >
              <social.icon size={16} />
            </a>
          ))}
        </div>
        <p className="section-num">Built with Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;
