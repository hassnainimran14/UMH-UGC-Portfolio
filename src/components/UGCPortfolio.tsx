import { useCallback, useRef, useState } from 'react';
import { ugcDemos } from '@/data/ugcDemos';
import { VideoCard } from './VideoCard';

export function UGCPortfolio() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const handleRegister = useCallback((id: number, video: HTMLVideoElement | null) => {
    videoRefs.current[id] = video;
  }, []);

  const handleRequestPlay = useCallback((id: number) => {
    Object.entries(videoRefs.current).forEach(([key, v]) => {
      if (!v) return;
      const vid = Number(key);
      if (vid !== id) {
        v.pause();
      } else {
        v.preload = 'auto';
        v.playbackRate = 1;
      }
    });
    setActiveId(id);
  }, []);

  return (
    <section id="demos" className="section-surface scroll-mt-20 py-24 sm:py-32">
      <div className="container-shell">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow"><span className="eyebrow-dot" /> FEATURED CREATIVE WORK</div>
            <h2 className="section-title">Product Stories That <span className="gradient-text">Capture Attention.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-secondary sm:text-base">Explore our UGC-style video demos, featuring product-focused storytelling, engaging hooks, and creative advertising angles across different industries.</p>
        </div>
        <div className="mt-6 flex items-center gap-3 text-sm font-medium text-muted"><span className="h-px w-8 bg-pink-400/70" /> Every product has a story. The right creative angle helps bring it to life.</div>
        <div className="mt-14 grid gap-x-7 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {ugcDemos.map((demo) => (
            <VideoCard
              key={demo.id}
              demo={demo}
              isActive={activeId === demo.id}
              onRegister={handleRegister}
              onRequestPlay={handleRequestPlay}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
