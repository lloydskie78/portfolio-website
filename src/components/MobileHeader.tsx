'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const MobileHeader = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-paper/90 backdrop-blur-md lg:hidden">
        <div className="flex items-center justify-between px-6 py-3">
          <a href="#home" className="font-pixel text-sm" onClick={() => setOpen(false)}>
            Lloyd Alcantara
          </a>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="p-1 text-ink"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-paper lg:hidden">
          <div className="flex items-center justify-between border-b border-border px-6 py-3">
            <a href="#home" className="font-pixel text-sm" onClick={() => setOpen(false)}>
              Lloyd Alcantara
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="p-1 text-ink"
            >
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col gap-6 px-6 py-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-2xl text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default MobileHeader;
