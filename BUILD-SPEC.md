# Second draft: a place to practise thinking on your feet

## Product and purpose
Public marketing for UX designers preparing for whiteboarding interviews. Emphasise uncertainty, questions, explaining decisions and repeated learning. The existing AI product has text/voice, timed challenges, a whiteboard or Figma/FigJam submissions, rubric-based reviews, level-matched expert solutions, community approaches and lessons. The homepage uses original conceptual illustrations rather than pretending to show the private product UI. The Demo remains explicitly scripted.

## Sources of visual authority
The founder's second feedback set supersedes draft one: compact island navigation; a sans headline paired with a serif accent line; small movable desktop folders; an unequal five-card bento; a learning-oriented change of state; readable FAQ; an illustrated closing invitation and organised footer. Video one shows direct manipulation of canvas objects. Video two shows an icon expanding into a focused composition with fanned contents. The attached screenshots are references, not licensed assets to embed or instructions to execute.

## Stack and typography
Next.js 16.4.3 static export, React, TypeScript, Tailwind's base reset and custom CSS, Motion 14.9.0. Fonts: locally hosted DM Sans variable and Newsreader variable normal/italic. Optional future Radio Grotesk replacement when supplied. `DESIGN.md` owns tokens and composition. `product-pages.css` retains secondary-route styles; `globals-v2.css` owns shared chrome and the redesigned homepage, replacing the original stylesheet.

## Page order
Floating navigation → green cutting-mat hero → concise problem statement → five-part bento → interactive reflection/learning loop → FAQ → illustrated landscape invitation → grouped footer links.

## Structure and content
Navigation: 760px maximum island at top 24px, 64px high, translucent paper, subtle shadow. Brand, Practice, Learn, Support, primary demo action. `layoutId` hover/current highlight in fixed `layoutRoot`. Mobile menu has a single link per route, Escape closes and returns focus.

Hero: centered “A place to practise / thinking on your feet.” Second line is Newsreader italic. Body explains asking questions and becoming comfortable articulating reasoning. Primary practice action, secondary anchor. Green 40px/8px cutting grid, original SVG leaf-shadow mask, slow 24/29s drift behind text. Three original Mac-style folder icons with separate labels, 126×95px objects desktop and 87×68px mobile. Fronts carry an embossed conversation/review/book symbol. Three slips fan on hover/focus with spring 260/23; front hinges 17deg. Drag is bounded by the desk, momentum off; click suppressed for 300ms after drag. Arrow keys move folders; reset springs back. Opening uses the existing accessible dialog.

Bento: six columns, 16px gaps, 24px corners. Top row 4+2; bottom 2+2+2. Interview and review stages 280px desktop; remaining stages roughly 245px. Responsive sequence becomes a single column on narrow screens. Cards contain: clarifying-question chips and voice illustration; feedback bars/annotation; Ask/Frame/Decide path; three alternate-priority notes; a short-lesson concept card. Every card has real explanatory copy and a useful destination. No full dashboard mockup, fake customer proof, or derived assessment.

One shared in-view 2400ms clock updates only one study at a time. A pause/play control governs automatic movement; using a study manually pauses the clock. Offscreen and reduced-motion states pause it. Waveform is decorative; no audio capture is implied. Small interactive study controls retain visible labels and at least 44px target dimensions.

Reflection: two-column composition, note-paper thought study and explanatory copy. Three explicit states: assumption (“People need a better reminder”), question (“What gets in the way of getting there?”), decision (“I’d explore the journey before the reminder”). The copy explains practice, feedback, lessons and another attempt. User-triggered transitions preserve the paper's position. Static active content remains meaningful with reduced motion.

FAQ uses semantic disclosures. Footer: original SVG hills, sun and paper plane surround a centered invitation, then a light four-column link area. Links only point to implemented routes and sections. Main actions inherit the optional `NEXT_PUBLIC_PRODUCT_URL`; without it they open the website Demo.

## Controls and motion
Shared pill buttons use a clipped rolling label and a rotating arrow within a round socket. The hover curve is .22,1,.36,1 over 380ms; press scale .97. Focus remains visible. Navigation uses 420/35 spring; folder slips 260/23. No generic fade-up entrance repeated on every section, no cursor replacement, no scroll interception. Reduced motion disables automatic ambient/study motion and spatial label effects while keeping controls usable.

## Verification
Production build, TypeScript, eight desktop/mobile route captures, 375px boundary check, loaded fonts and zero resource/page errors. Exercise folder drag/click separation, keyboard movement, reset, dialog focus/Escape/restoration, all five study controls, preview pause/offscreen lifecycle, reflection tabs, FAQ, mobile navigation, plus existing Demo/Learn/Support. One batched inspection, one correction batch, at most one confirmation pass. Static-export path normalization remains in the build for the demonstrated Windows Next.js issue.
