import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { WHATSAPP_URL } from '@/config';

function PreviewFrame({ className, label, accent }: { className: string; label: string; accent: string }) {
  return (
    <div className={`preview-frame ${className}`}>
      <div className={`preview-art ${accent}`}>
        <div className="preview-glass" />
        <span className="preview-label">{label}</span>
        <span className="preview-play"><Play size={15} fill="currentColor" /></span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="container-shell relative grid items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div className="max-w-2xl">
          <div className="eyebrow"><span className="eyebrow-dot" /> UGC VIDEO CREATIVES FOR MODERN BRANDS</div>
          <h1 className="mt-7 max-w-2xl font-display text-[clamp(3.25rem,7vw,6.4rem)] font-bold leading-[0.96] tracking-[-0.065em] text-slate-900">
            Make Your Product <span className="gradient-text">Impossible</span> to Ignore.
          </h1>
          <p className="mt-7 max-w-xl font-display text-xl font-semibold leading-snug text-slate-700 sm:text-2xl">Scroll-Stopping Videos. Built for Better Advertising.</p>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary sm:text-lg sm:leading-8">We create engaging vertical UGC-style video creatives that bring products to life through compelling hooks, authentic storytelling, and professional editing. Designed for e-commerce, D2C, and product brands running Meta Ads, Instagram Reels, and TikTok campaigns.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#demos" className="button-primary group">
              Explore UGC Demos
              <ArrowDown size={17} className="transition-transform group-hover:translate-y-1" />
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="button-secondary group">
              Book Your UGC Package
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
            <span>Product Storytelling</span><span className="h-1 w-1 rounded-full bg-pink-400" /><span>Short-Form Video</span><span className="h-1 w-1 rounded-full bg-pink-400" /><span>Advertising Creatives</span>
          </div>
        </div>

        <div className="relative mx-auto h-[570px] w-full max-w-[540px] sm:h-[680px]">
          <div className="absolute inset-x-8 top-10 h-[78%] rounded-[3rem] bg-violet/10 blur-3xl" />
          <PreviewFrame className="hero-preview-left" label="STYLE / 01" accent="preview-purple" />
          <PreviewFrame className="hero-preview-right" label="HOOK / 03" accent="preview-pink" />
          <div className="hero-main-preview">
            <div className="hero-main-inner">
              <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-white/60"><span>UMH / CREATIVE 001</span><span>09:16</span></div>
              <div className="hero-product-art">
                <div className="product-ring product-ring-one" />
                <div className="product-ring product-ring-two" />
                <div className="product-bottle"><span /></div>
                <div className="product-word">STORY<br /><b>FIRST</b></div>
              </div>
              <div className="mt-auto">
                <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/60"><span className="h-1 w-1 rounded-full bg-pink-300" /> Vertical creative preview</div>
                <div className="h-1 overflow-hidden rounded-full bg-white/15"><div className="h-full w-[42%] rounded-full bg-gradient-to-r from-violet-400 to-pink-400" /></div>
              </div>
              <span className="hero-play"><Play size={22} fill="currentColor" /></span>
            </div>
          </div>
          <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-900/10 bg-slate-900/85 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 backdrop-blur-sm">Product-led creative direction</div>
        </div>
      </div>
    </section>
  );
}
