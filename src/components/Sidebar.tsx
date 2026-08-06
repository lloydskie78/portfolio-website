import ThemeToggle from './ThemeToggle';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col justify-between overflow-y-auto border-r border-border px-6 py-8 lg:flex">
      <div>
        <a href="#home" className="font-pixel text-sm">
          Lloyd Alcantara
        </a>

        <nav className="mt-10 flex flex-col gap-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <a
          href="mailto:alcantaralloydgene@gmail.com"
          className="section-num transition-colors hover:text-ink"
        >
          email
        </a>
        <ThemeToggle />
      </div>
    </aside>
  );
};

export default Sidebar;
