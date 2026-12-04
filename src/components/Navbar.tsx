import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_URL } from '@/config';
import { MobileMenu } from './MobileMenu';

const links = [
  { label: 'Demos', href: '#demos' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-ink/85 backdrop-blur-xl">
        <div className="container-shell flex h-[76px] items-center justify-between gap-6">
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="United Media Hub home">
            <img src="/umh-logo.png" alt="United Media Hub logo" className="h-11 w-auto shrink-0 object-contain" />
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate font-display text-sm font-bold tracking-wide text-slate-900">United Media Hub</span>
              <span className="mt-0.5 block truncate text-[9px] font-bold tracking-[0.2em] text-muted">UGC VIDEO PORTFOLIO</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">{link.label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 sm:flex">
              Chat on WhatsApp
              <ArrowUpRight size={16} />
            </a>
            <button onClick={() => setIsMenuOpen(true)} className="icon-button lg:hidden" aria-label="Open menu" aria-expanded={isMenuOpen}>
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
