import { ArrowUpRight, Mail } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT_EMAIL, WHATSAPP_URL } from '@/config';

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 pb-24 sm:pb-32">
      <div className="container-shell">
        <div className="contact-panel relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:px-20">
          <div className="contact-glow" />
          <div className="relative z-10 max-w-3xl">
            <div className="eyebrow"><span className="eyebrow-dot" /> LET'S CREATE SOMETHING GREAT</div>
            <h2 className="mt-6 font-display text-[clamp(2.8rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.065em] text-slate-900">Let's Make Your Product the <span className="gradient-text">Next Great Story.</span></h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">Have a product worth showcasing? Let's create engaging video content that highlights its value, connects with your audience, and fits your advertising goals.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="button-primary"><WhatsAppIcon size={17} /> Chat With Us on WhatsApp</a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="button-secondary"><Mail size={17} /> Email Our Team</a>
            </div>
            <p className="mt-7 text-xs font-medium text-muted">Tell us about your product, your brand, and the kind of creative you're looking for.</p>
          </div>
          <ArrowUpRight className="absolute bottom-8 right-8 text-slate-900/10 sm:bottom-12 sm:right-12" size={100} strokeWidth={0.7} />
        </div>
      </div>
    </section>
  );
}
