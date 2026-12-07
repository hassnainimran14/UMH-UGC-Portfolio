import { ArrowDown, ArrowUpRight, Play } from 'lucide-react';
import { WHATSAPP_URL } from '@/config';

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

        <div className="relative mx-auto min-h-[540px] w-full max-w-[540px] sm:min-h-[620px]">
          <div className="hero-showcase-glow" />
          <div className="hero-showcase-card">
            <div className="hero-showcase-topline">
              <span className="reel-ad-badge"><span className="reel-ad-dot" /> 9:16 REEL AD</span>
              <span className="hero-card-code">UMH / CREATIVE 001</span>
            </div>
            <div className="hero-showcase-stage">
              <div className="showcase-sun" />
              <div className="showcase-grid" />
              <div className="showcase-product-shadow" />
              <div className="showcase-bottle"><span className="showcase-bottle-cap" /><span className="showcase-bottle-label">GLOW<br /><b>DAILY</b></span></div>
              <span className="showcase-side-label">SKIN / ROUTINE<br /><b>01 — 03</b></span>
              <div className="showcase-hook">Stop scrolling<br /><span>if your skin feels dry</span><br />by 2 PM</div>
              <div className="showcase-caption"><span className="caption-dot" /> Native caption preview</div>
              <span className="showcase-play"><Play size={18} fill="currentColor" /></span>
              <div className="showcase-waveform" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
            <div className="hero-showcase-metrics">
              <div><strong>3-SEC</strong><span>HOOK</span></div>
              <div><strong>NATIVE</strong><span>CAPTIONS</span></div>
              <div><strong>META + TIKTOK</strong><span>READY</span></div>
            </div>
          </div>
          <div className="showcase-float-card"><span className="h-2 w-2 rounded-full bg-pink-500" /><span>Product-led creative direction</span><ArrowUpRight size={15} /></div>
        </div>
      </div>
    </section>
  );
}
