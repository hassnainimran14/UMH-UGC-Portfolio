import { ArrowUpRight, CheckCircle, Clapperboard, Package } from 'lucide-react';
import { WHATSAPP_URL } from '@/config';

const steps = [
  { number: '01', title: 'Share Your Product & Goal', description: 'Tell us about your product, target audience, and the purpose of your video creative.', label: 'What We Need', icon: Package, items: ['Product details', 'Product images or references', 'Target audience', 'Advertising goals', 'Creative preferences'] },
  { number: '02', title: 'Script, Shoot & Edit', description: 'We develop the creative direction, structure the video around a strong hook, and produce an engaging final edit.', label: 'What Happens', icon: Clapperboard, items: ['Creative concept development', 'Hook and script preparation', 'Product-focused visuals', 'Video editing', 'Final creative refinement'] },
  { number: '03', title: 'Ready-to-Run Delivery', description: 'Receive polished vertical video creatives prepared for your selected social and advertising platforms.', label: 'Deliverables', icon: CheckCircle, items: ['Vertical 9:16 video', 'Meta Ads-ready creative', 'Instagram Reels format', 'TikTok-compatible format', 'Final video files'] },
];

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-shell">
        <div className="max-w-2xl">
          <div className="eyebrow"><span className="eyebrow-dot" /> SIMPLE PROCESS. PROFESSIONAL EXECUTION.</div>
          <h2 className="section-title">From Product Idea to <span className="gradient-text">Ready-to-Run Creative.</span></h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-secondary">We keep the creative process simple, collaborative, and focused on your advertising goals.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return <article key={step.number} className="process-card"><div className="flex items-start justify-between"><span className="text-sm font-bold tracking-[0.2em] text-pink-300">STEP {step.number}</span><span className="process-icon"><Icon size={21} /></span></div><h3 className="mt-9 font-display text-2xl font-semibold leading-tight text-slate-900">{step.title}</h3><p className="mt-4 text-sm leading-6 text-secondary">{step.description}</p><div className="mt-8 border-t border-slate-200 pt-5"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{step.label}</p><ul className="mt-4 space-y-3">{step.items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle size={15} className="shrink-0 text-pink-300" />{item}</li>)}</ul></div></article>;
          })}
        </div>
        <div className="workflow-cta mt-7 flex flex-col gap-7 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300">A simple start</p><h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl">Ready to Create Your First Video?</h3><p className="mt-3 max-w-xl text-sm leading-6 text-secondary">Share your product and advertising goals. Let's discuss the right creative direction.</p></div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="button-primary shrink-0">Start Your UGC Project <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}
