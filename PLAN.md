# Second-draft redesign

Summary: Replace the homepage's repetitive product-screen story with a problem-led, tactile landing page. Retain the green cutting mat, use compact desktop-style folders and a five-part bento with miniature motion studies. Redesign navigation, typography, shared controls and footer across all routes.

## Context
- `src/components/home.tsx` owns the current homepage and exports `ReviewSheet`, consumed by Demo. Preserve that exported component and the existing demo/learning/support behavior.
- `src/components/site.tsx` owns shared navigation, `ActionLink`, `Arrow`, accessible dialogs, FAQ and footer. Update presentation here so the rest of the site inherits coherent controls.
- `src/app/globals.css` contains the old homepage plus secondary route styles. Replace homepage styles rather than stacking competing selectors. Keep secondary route selectors and give them the new tokens and typography.
- Product facts live in `PRODUCT.md`; live destination remains `src/lib/config.ts`. No new product capability, outcome statistic, customer claim, or private interface is needed.
- Current source is a clean, locally committed Next.js static-export repository. GitHub upload remains pending connection availability; this redesign should be reviewed before synchronization.

## Reference synthesis
Study supplied stills for compact island navigation, serif/sans editorial contrast, clear negative space, believable desktop objects, unequal bento proportions, and a composed illustrated closing invitation. Study both supplied videos for motion timing and spatial behavior before implementing.

## System impact
The content model and backend boundary stay the same. New local UI state: draggable folder positions, active bento examples, motion playback control, hovered navigation item. State belongs to the component that owns the interaction. Motion sequences pause when outside the viewport and respect reduced motion. No real AI or microphone work is added.

## Proposed structure
1. Floating navigation: brand, Practice/Learn/Support, a clear demo action; shared-layout hover indicator and compact mobile menu.
2. Cutting-mat hero: sans statement with a complementary serif second line, focused problem copy, pill controls, small movable desktop-style folders for practice/feedback/learning.
3. Short problem statement: explain the gap between knowing design and explaining it under interview pressure. A concise, paced text composition, not a product UI block.
4. Five-part bento: clarify with an interviewer; practise the process; receive actionable review; explore alternate approaches; build foundations in lessons. Each contains an abstract, functional motion study and concrete copy.
5. Learning loop: a changeable thought from assumption to question to decision, followed by a simple practice/reflect/learn/retry path.
6. FAQ: readable answers with restrained disclosure motion.
7. Footer: illustrated outdoor/light-and-paper closing scene, distinct CTA and useful grouped links, followed by a quiet utility row.

## Implementation
- Rewrite `home.tsx` around this progression, retain `ReviewSheet` for Demo.
- Add `components/feature-studies.tsx` for the five independent, in-view motion studies.
- Redesign `site.tsx` navigation/footer and button states without duplicating routes or focus behavior.
- Replace Instrument Sans with a more deliberate sans/serif pairing, locally hosted; optional Radio Grotesk can replace the sans when supplied with a web license.
- Rewrite `DESIGN.md` with the new visual authority and present the ordered section composition before UI implementation.
- Preserve static-export normalisation, existing interactive Demo/Learn/Support and product URL configuration.

## Verification
- Production build + TypeScript.
- One batched desktop/mobile inspection and a single correction/confirmation pass.
- Check 375/390 and 1440px widths, fonts, no failed resources or overflow.
- Exercise navigation, folder drag vs click, reset positions, dialogs/focus restoration, all five bento controls, pause/resume, FAQ, reduced motion, and existing lesson/search/demo flows.

Status: complete. Reference study, structure, implementation, one desktop/mobile inspection, one correction batch and final visual/functional confirmation passed. Existing GitHub authentication was verified for the previously requested private repository push.
