# Project memory

## Product intent & audience

- Single-page portfolio site for United Media Hub showcasing UGC (user-generated content) video creatives; converts product brands into WhatsApp inquiries.
- Audience: brand owners/marketers seeking vertical (9:16) video ads for Meta/Instagram Reels/TikTok.
- Structure: Hero → Demos (#demos) → Process (#process) → Contact (#contact) → Footer, plus fixed floating WhatsApp button.

## Brand personality & voice

- Premium, modern, conversion-focused; energetic but professional ("Growth with Automation").
- Tagline/description voice: short, benefit-led copy ("Creative video advertising and digital growth solutions for modern brands").
- Honest presentation: no fabricated media — empty slots show "Video Coming Soon" rather than fake content.

## Visual design & UX direction

- Dark premium theme; violet/purple/pink identity matching the UMH logo (/umh-logo.png); elevated surfaces like #1D1A32 with subtle violet→pink gradient glows.
- Max content width ~1200–1280px, generous section padding, consistent card radii/borders.
- Demo cards: category badge (uppercase) → 9:16 video frame (aspect-[9/16], object-cover, rounded, subtle border, dark fallback) → title → short description (angles list max 3–4) → WhatsApp CTA "Create a Video Like This".
- Video behavior: no autoplay; click-to-play via centered button (try/catch .play()); native controls once playing; poster + preload="none" + playsInline; shared activeId in UGCPortfolio so only one video plays at a time.
- Empty/error states: empty videoUrl renders no <video> src (no media requests); failed poster or video error falls back to violet/purple gradient placeholder with "Video Coming Soon" label; CTA remains functional; no layout shift.
- Mobile: single-column videos, compact nav/mobile menu, full-width CTAs, no horizontal scroll; floating WhatsApp button placed to avoid overlapping content/controls.
- Accessibility: semantic landmarks (header/nav/main/section/footer), labelled buttons, visible focus, sufficient contrast, respect prefers-reduced-motion; smooth scroll with scroll-margin-top for sticky nav.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript, Tailwind CSS, lucide-react only for icons; `@/` path alias for imports.
- Portfolio is data-driven: centralized array of demo objects (id, category, title, description, angles, whatsappMessage, poster, videoUrl). Adding a demo = adding one object; never hardcode per-product card components. Single reusable VideoCard component.
- Seeded 5 demos: skincare (Beauty & Skincare), handbag (Fashion & Accessories), power bank (Tech & Gadgets), insulated bottle (Fitness & Lifestyle), night lamp (Home & Ambience) — all with videoUrl "" pending real files in /public/videos/.
- WhatsApp deep links (buildWhatsAppLink) open in new tab; per-product pre-filled messages plus global WHATSAPP_URL for CTA blocks and floating button; secondary contact via mailto:info@unitedmediahub.com; main site via MAIN_WEBSITE_URL (rel noopener noreferrer).
- Process section: 3 step cards (Share Your Product & Goal / Script, Shoot & Edit / Ready-to-Run Delivery) with lucide icons and "What We Need / What Happens / Deliverables" lists.
- Performance: no autoplay, lazy media (preload="none"), explicit aspect ratios, minimal animations.
- Priority order: vertical videos as the hero attraction → brand colors → expandable data → easy MP4/poster swap → per-product WhatsApp → mobile-first → stable, modular code.

## Open questions & assumptions

- Real video/poster files not yet supplied (/public/videos/demo-01.mp4, poster-01.jpg pattern defined but unused); all demos currently show placeholders.
- Exact WhatsApp number and MAIN_WEBSITE_URL values are referenced via constants (WHATSAPP_URL, MAIN_WEBSITE_URL) — assumed configured centrally; verify they're set correctly for production.
- Logo asset path (/umh-logo.png) assumed present in public; original aspect ratio to be preserved.