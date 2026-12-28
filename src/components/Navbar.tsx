import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '#units', label: 'Units' },
    { href: '#how', label: 'How to use' },
    { href: '#team', label: 'Team' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[rgba(120,150,255,0.22)] bg-[#050a18]/85 backdrop-blur-md">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display font-extrabold text-xl tracking-tight text-[#f0f4ff] whitespace-nowrap shrink-0 hover:text-[#6a94ff] transition-colors"
        >
          OS Visual Lab
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#f0f4ff]/90 hover:text-[#6a94ff] transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#units"
            className="px-4 py-2 rounded-lg bg-[#6a94ff] text-[#050a18] text-sm font-semibold hover:bg-[#84a7ff] transition-colors whitespace-nowrap shrink-0"
          >
            Explore
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[rgba(120,150,255,0.28)] text-[#f0f4ff] text-sm font-medium hover:border-[#6a94ff] transition-colors shrink-0"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>Menu</span>
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-[rgba(120,150,255,0.22)] bg-[#050a18]/98 px-6 py-2 flex flex-col"
          aria-label="Mobile"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="py-3 text-[#f0f4ff] font-medium border-b border-[rgba(120,150,255,0.12)] last:border-b-0 hover:text-[#6a94ff] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#units"
            onClick={() => setOpen(false)}
            className="mt-2 mb-2 py-2.5 text-center rounded-lg bg-[#6a94ff] text-[#050a18] font-semibold"
          >
            Explore simulators
          </a>
        </nav>
      )}
    </header>
  );
}
