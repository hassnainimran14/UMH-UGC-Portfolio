# Project memory

## Product intent & audience

- Single-page portfolio site for United Media Hub showcasing UGC (user-generated content) video creatives; converts product brands into WhatsApp inquiries.
- Audience: brand owners/marketers seeking vertical (9:16) video ads for Meta/Instagram Reels/TikTok.
- Structure: Hero → Demos (#demos) → Process (#process) → Contact (#contact) → Footer, plus fixed floating WhatsApp button.
- Videos are lightweight local MP4s (/demo-01.mp4–/demo-05.mp4) in /public/videos/, no external/heavy media.

## Brand personality & voice

- Premium, modern, conversion-focused; energetic but professional ("Growth with Automation").
- Short, benefit-led copy ("Creative video advertising and digital growth solutions for modern brands").
- Honest presentation: no fabricated media — real assets/placeholders rather than fake content.
- Hero sells craft via a real visual preview, not video playback — agency-grade look at zero media cost.

## Visual design & UX direction

- Dark premium theme overall; violet/purple/pink identity matching UMH logo (/umh-logo.png); elevated surfaces ~#1D1A32 with subtle violet→pink gradient glows.
- Hero right side (updated): clean, straight (non-tilted) light frame matching a light aesthetic — deliberately not purple. Contains a crisp 9:16 preview via `<video src="/demo-01.mp4#t=0.1" preload="metadata" playsinline muted class="w-full h-full object-cover">` showing the real first frame without autoplay. Overlays: subtle top label "9:16 UGC SAMPLE" and bottom caption strip "Hook • Story • CTA". Kept uncluttered and well-proportioned on mobile and desktop.
- Earlier CSS/SVG "REEL AD" mockup was replaced by this real-frame preview — do not reintroduce the tilted purple card.
- Demo cards: category badge → 9:16 video frame (aspect-[9/16], rounded, subtle border) → title → description (angles max 3–4) → WhatsApp CTA "Create a Video Like This".
- Video thumbnail behavior: preload="metadata" with `#t=0.1` on src to render first frame; dark gradient overlay behind centered play button; no autoplay; click-to-play via try/catch .play(); native controls once playing; shared activeId so only one plays at a time.
- Empty/error states supported: empty videoUrl → no src; failed load → gradient placeholder with "Video Coming Soon"; no layout shift.
- Mobile: single-column videos, compact nav, full-width CTAs; floating WhatsApp button avoids overlap.
- Accessibility: semantic landmarks, labelled buttons, visible focus, contrast, prefers-reduced-motion; smooth scroll with scroll-margin-top.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react only; `@/` path alias for imports.
- Data-driven portfolio: centralized demo array (id, category, title, description, angles, whatsappMessage, poster, videoUrl); single reusable VideoCard component; adding a demo = one object.
- Seeded 5 demos wired to real MP4 paths: skincare (Beauty & Skincare), handbag (Fashion & Accessories), power bank (Tech & Gadgets), insulated bottle (Fitness & Lifestyle), night lamp (Home & Ambience).
- `#t=0.1` + metadata preload chosen over poster files to get real thumbnails without extra asset maintenance; reused in hero for a zero-cost real visual.
- Hero changes are scoped: only right-side visual; left hero text/buttons and all other sections untouched.
- WhatsApp deep links open in new tab; per-product pre-filled messages plus global WHATSAPP_URL; secondary contact mailto:info@unitedmediahub.com; MAIN_WEBSITE_URL with rel noopener noreferrer.
- Performance: no autoplay, muted/playsinline metadata-only hero video, lazy metadata loading, explicit aspect ratios, minimal animations; production build/type/lint checks pass.
- Priority: vertical videos as hero attraction → light, clean hero preview → brand colors → easy MP4 swap → per-product WhatsApp → mobile-first → fast load.

## Open questions & assumptions

- Videos exist as /demo-01.mp4–/demo-05.mp4 in /public/videos/ (paths referenced); poster fields remain optional/unused.
- Hero relies on demo-01's first frame being visually appealing as a static preview — confirm frame quality.
- WHATSAPP_URL and MAIN_WEBSITE_URL values assumed configured centrally — verify before production.
- Logo asset /umh-logo.png assumed present in public; aspect ratio preserved.