import { ArrowUpRight, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT_EMAIL, MAIN_WEBSITE_URL, WHATSAPP_URL } from '@/config';

const footerLinks = [
  { label: 'Demos', href: '#demos' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 pt-14 sm:pt-20">
      <div className="container-shell">
        <div className="grid gap-12 pb-14 md:grid-cols-[1.4fr_0.65fr_1fr]">
          <div className="max-w-sm"><a href="#top" className="inline-flex items-center gap-3"><img src="/umh-logo.png" alt="United Media Hub logo" className="h-12 w-auto object-contain" /><span className="font-display text-sm font-bold text-slate-900">United Media Hub</span></a><p className="mt-5 text-sm leading-6 text-secondary">Creative video advertising and digital growth solutions for modern brands.</p><p className="mt-4 text-sm font-medium text-pink-700">Growth with Automation.</p></div>
          <div><p className="footer-heading">Explore</p><nav className="mt-5 flex flex-col items-start gap-3" aria-label="Footer navigation">{footerLinks.map((link) => <a key={link.href} href={link.href} className="footer-link">{link.label}</a>)}</nav></div>
          <div><p className="footer-heading">Contact</p><div className="mt-5 flex flex-col items-start gap-3"><a className="footer-link inline-flex items-center gap-2" href={`mailto:${CONTACT_EMAIL}`}><Mail size={15} /> {CONTACT_EMAIL}</a><a className="footer-link inline-flex items-center gap-2" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={15} /> WhatsApp</a><a className="footer-link inline-flex items-center gap-2" href={MAIN_WEBSITE_URL} target="_blank" rel="noopener noreferrer">unitedmediahub.com <ArrowUpRight size={15} /></a></div></div>
        </div>
        <div className="flex flex-col gap-4 border-t border-slate-200 py-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between"><p>© 2026 United Media Hub. All Rights Reserved.</p><p className="text-slate-500">UNITED MEDIA HUB — GROWTH WITH AUTOMATION.</p></div>
        <div className="border-t border-slate-200 py-5 text-center text-xs text-muted">Creative Videos. Smarter Advertising. Better Connections.</div>
      </div>
    </footer>
  );
}
