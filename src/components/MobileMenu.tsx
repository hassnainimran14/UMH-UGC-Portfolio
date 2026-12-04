import { ArrowUpRight, X } from 'lucide-react';
import { WHATSAPP_URL } from '@/config';
import { WhatsAppIcon } from './WhatsAppIcon';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const links = [
  { label: 'Demos', href: '#demos' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/20 backdrop-blur-sm lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="absolute right-0 top-0 flex h-full w-[min(88vw,360px)] flex-col border-l border-slate-200 bg-surface px-6 pb-8 pt-6 shadow-2xl shadow-slate-900/10">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-semibold tracking-[0.16em] text-slate-900">MENU</span>
          <button onClick={onClose} className="icon-button" aria-label="Close menu">
            <X size={22} />
          </button>
        </div>
        <nav className="mt-16 flex flex-col gap-2" aria-label="Mobile navigation links">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={onClose} className="group flex items-center justify-between border-b border-slate-200 py-5 font-display text-2xl font-semibold text-slate-900 transition-colors hover:text-pink-300">
              {link.label}
              <ArrowUpRight size={22} className="text-slate-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-pink-300" />
            </a>
          ))}
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={onClose} className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-surface">
          <WhatsAppIcon size={18} />
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
