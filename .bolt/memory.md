# Project memory

## Product intent & audience

- Single-page portfolio site for United Media Hub showcasing UGC (user-generated content) video creatives; converts product brands into WhatsApp inquiries.
- Audience: brand owners/marketers seeking vertical (9:16) video ads for Meta/Instagram Reels/TikTok.
- Structure: Hero → Demos (#demos) → Process (#process) → Contact (#contact) → Footer, plus fixed floating WhatsApp button.
- Videos are lightweight local MP4s (/demo-01.mp4–/demo-05.mp4) in /public/videos/, no external/heavy media.

## Brand personality & voice

- Premium, modern, conversion-focused; energetic but professional ("Growth with Automation").
- Short, benefit-led copy ("Creative video advertising and digital growth solutions for modern brands").
- Honest presentation: no fabricated media — placeholders rather than fake content.
- Hero sells craft via a static CSS/SVG UGC ad mockup, not video — agency-grade look at zero media cost.

## Visual design & UX direction

- Dark premium theme; violet/purple/pink identity matching UMH logo (/umh-logo.png); elevated surfaces ~#1D1A32 with subtle violet→pink gradient glows.
- Hero right side: lightweight static 9:16 "REEL AD" showcase card (pure CSS/SVG) — badge, hook text ("Stop scrolling if your skin feels dry by 2 PM"), waveform/caption bar, creative metrics (3-Sec Hook • Native Captions • Meta & TikTok Ready). No images/video.
- Demo cards: category badge → 9:16 video frame (aspect-[9/16], rounded, subtle border) → title → description (angles max 3–4) → WhatsApp CTA "Create a Video Like This".
- Video thumbnail behavior: preload="metadata" with `#t=0.1` on src to render first frame; dark gradient overlay behind centered play button; no autoplay; click-to-play via try/catch .play(); native controls once playing; shared activeId so only one plays at a time.
- Empty/error states still supported: empty videoUrl → no src; failed load → gradient placeholder with "Video Coming Soon"; no layout shift.
- Mobile: single-column videos, compact nav, full-width CTAs; floating WhatsApp button avoids overlap.
- Accessibility: semantic landmarks, labelled buttons, visible focus, contrast, prefers-reduced-motion; smooth scroll with scroll-margin-top.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react only; `@/` path alias for imports.
- Data-driven portfolio: centralized demo array (id, category, title, description, angles, whatsappMessage, poster, videoUrl); single reusable VideoCard component; adding a demo = one object.
- Seeded 5 demos wired to real MP4 paths: skincare (Beauty & Skincare), handbag (Fashion & Accessories), power bank (Tech & Gadgets), insulated bottle (Fitness & Lifestyle), night lamp (Home & Ambience).
- Chose `#t=0.1` + metadata preload over poster files to get real thumbnails without extra asset maintenance.
- WhatsApp deep links open in new tab; per-product pre-filled messages plus global WHATSAPP_URL; secondary contact mailto:info@unitedmediahub.com; MAIN_WEBSITE_URL with rel noopener noreferrer.
- Performance: no autoplay, lazy metadata loading, explicit aspect ratios, minimal animations; production build/type/lint checks pass.
- Priority: vertical videos as hero attraction → brand colors → easy MP4 swap → per-product WhatsApp → mobile-first → fast load.

## Open questions & assumptions

- Videos exist as /demo-01.mp4–/demo-05.mp4 in /public/videos/ (paths referenced); poster fields remain optional/unused.
- WHATSAPP_URL and MAIN_WEBSITE_URL values assumed configured centrally — verify before production.
- Logo asset /umh-logo.png assumed present in public; aspect ratio preserved.