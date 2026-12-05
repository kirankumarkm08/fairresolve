## Project rules
- Brand name and nav live only in src/config/site.ts; media paths only in src/content/media.ts (empty src = placeholder MediaSlot).
- Motion tokens live in src/lib/motion.ts; animate only transform/opacity; MotionConfig reducedMotion="user" in __root plus CSS reduced-motion fallback.
- Scroll/hero reveals are CSS (.reveal/.reveal-item/.hero-in gated by html.js + no-preference), never motion initial="hidden": content must render visible before hydration and for reduced motion.
- Copy must never imply legal advice, deciding who is right, guaranteed wins or guaranteed respondent participation; unknown facts must be omitted or described without inventing details.
- Enquiries are stored in public.pilot_enquiries via the submitEnquiry server fn (anon insert-only RLS, no reads) so no lead is lost.
- "Check your route" self-check logic lives in src/lib/route-check.ts with tests; it is a guide only, a case manager decides the real route.
- Premium visual layer utilities (glass, card-lift, img-zoom, grid-bg, orb, text-gradient, shadow-elevated) live in src/styles.css; reuse them instead of ad-hoc effects for consistency.
- Full-bleed background media uses MediaSlot's fill mode with playbackControl so video playback remains centralized and visitors can pause motion.
- Mobile preview panels use content-safe minimum heights rather than clipped aspect ratios; shared navigation switches to its touch menu below the large breakpoint to avoid crowded tablet rows.


