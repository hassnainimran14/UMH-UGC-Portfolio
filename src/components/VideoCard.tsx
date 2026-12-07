import { ArrowUpRight, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppLink } from '@/config';
import type { UGCDemo } from '@/data/ugcDemos';

interface VideoCardProps {
  demo: UGCDemo;
  isActive: boolean;
  onRegister: (id: number, video: HTMLVideoElement | null) => void;
  onRequestPlay: (id: number) => void;
}

export function VideoCard({ demo, isActive, onRegister, onRequestPlay }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Register (and unregister) this card's video element with the parent.
  useEffect(() => {
    onRegister(demo.id, videoRef.current);
    return () => onRegister(demo.id, null);
  }, [demo.id, onRegister]);

  const handlePlay = () => {
    if (!demo.videoUrl || videoFailed) return;
    onRequestPlay(demo.id);
    void videoRef.current?.play().catch(() => setVideoFailed(true));
  };

  // When another card becomes active while this one is playing, reflect that in state.
  useEffect(() => {
    if (!isActive && hasStarted && !videoRef.current?.paused) {
      setHasStarted(false);
    }
  }, [isActive, hasStarted]);

  const showPlaceholder = !demo.videoUrl || videoFailed;
  const videoSrc = demo.videoUrl ? `${demo.videoUrl}#t=0.1` : undefined;

  return (
    <article className="group flex flex-col">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="category-badge">{demo.category}</span>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">UGC / 9:16</span>
      </div>
      <div className="video-frame">
        {showPlaceholder ? (
          <div className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${demo.id % 2 === 0 ? 'from-[#211840] via-[#302052] to-[#171528]' : 'from-[#251535] via-[#40204f] to-[#171528]'}`}>
            {demo.poster && !posterFailed && <img src={demo.poster} alt="" className="absolute inset-0 h-full w-full object-cover" onError={() => setPosterFailed(true)} />}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(236,72,153,0.34),transparent_35%),radial-gradient(circle_at_20%_80%,rgba(124,58,237,0.4),transparent_40%)]" />
            <div className="placeholder-lines" />
            <div className="absolute inset-x-6 bottom-7 text-center"><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Replaceable creative frame</p><p className="mt-2 font-display text-lg font-semibold text-white/90">Video Coming Soon</p></div>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              src={videoSrc}
              poster={demo.poster || undefined}
              preload="metadata"
              playsInline
              controls={hasStarted && isActive}
              onPlay={() => { setHasStarted(true); onRequestPlay(demo.id); }}
              onPause={() => { if (!isActive) setHasStarted(false); }}
              onError={() => { setVideoFailed(true); setHasStarted(false); }}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {!(hasStarted && isActive) && <div className="video-thumbnail-overlay" aria-hidden="true" />}
          </>
        )}
        {!(hasStarted && isActive) && (
          <button
            type="button"
            onClick={handlePlay}
            className="video-play-button"
            aria-label={showPlaceholder ? `Preview ${demo.title} coming soon` : `Play ${demo.title}`}
          >
            <Play size={21} fill="currentColor" />
          </button>
        )}
        <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-slate-900/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/75">
          {demo.id < 10 ? `0${demo.id}` : demo.id}
        </div>
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-slate-900">{demo.title}</h3>
        <p className="mt-3 text-sm leading-6 text-secondary">{demo.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${demo.title} creative angles`}>
          {demo.angles.slice(0, 4).map((angle) => <li key={angle} className="rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-muted">{angle}</li>)}
        </ul>
        <a href={buildWhatsAppLink(demo.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-violet/30 bg-violet/10 px-4 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-violet/60 hover:bg-violet/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300">Create a Video Like This <ArrowUpRight size={16} /></a>
      </div>
      <span className="sr-only">{isActive ? 'Video is active' : ''}</span>
    </article>
  );
}
