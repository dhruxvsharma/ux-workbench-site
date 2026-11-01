# Design contract — second draft

Mode: Persuade for Home; Experience for the illustrative Demo; Read for Learn and Support.

Identity: a sunlit designer's workbench. Retain the pinned green cutting mat and leaf shadows, but replace the first draft's heavy folders, flat journey sections and dark closing block. The new references establish compact floating navigation, desktop-sized movable folders, expressive serif/sans typography, five unequal bento compositions and an illustrated landscape closing invitation. The problem and the learning experience lead; product interface screenshots do not.

Palette: mat #164c35; mat-dark #0c3123; paper #f6f4e9; ink #243b2f; muted #667268; folder-yellow #e3c372; folder-blue #afc5d2; folder-coral #d8a38d. Accent colours identify the three folders, not arbitrary headline fragments.

Typography: locally hosted DM Sans variable 400–600 for main headings, body and UI, paired with Newsreader variable italic 400 for complete editorial accent lines and reflective statements. Radio Grotesk was suggested but not supplied; the sans is replaceable. Hero sans 78px/1.04, serif 94px/.98 on desktop, 44px/52px mobile. Tracking -.045em sans and -.035em serif. Body 16–18px/1.65, section titles 44–54px. No repeated labels above every section, no one-word rainbow emphasis.

Layout: 1120px content maximum, 8px spacing rhythm, 24px mobile gutters. Navigation is a 760px floating island, 64px high. Hero headline centered, three compact 126px folder objects below it in a roughly 650px workspace. The five-card bento uses a six-column grid: first row 4+2 columns, second row 2+2+2. Cards 24px radius, 16px gaps, distinct 210–250px visual stages with calm copy below. Mobile grid becomes a considered one-column sequence. Short problem statement in a narrow editorial column. Learning reflection uses two complementary columns. Footer landscape invitation precedes a tidy white link area.

Wireframe: floating navigation → mat hero + small folders → problem statement → five-part bento → changing-your-mind learning loop → FAQ → illustrated invitation → grouped footer.

Motion: physically restrained premium personality. Spring stiffness 360/damping 30 for controls; 220/24 for folder paper, 420/35 for shared navigation highlight. Buttons roll their label and turn the arrow inside a circular socket, press scale .97, without a floating shadow jump. Mac-style folder fronts tilt 14deg and fan three paper slips. Folder dragging is bounded, click suppressed after a drag, keyboard arrow movement and reset are provided. Bento previews share a single in-view clock and pause control; manual actions pause the clock. Use CSS/SVG skeleton line draws, path reveals, spring card switching, and small waveform changes. No fake loading spinners. Pause offscreen, respect reduced motion, and preserve static useful states. Existing accessible dialogs retain focus trapping/Escape/restoration.

Plan review: the user explicitly requested a bento, so unequal bento cards replace the old feature-section pattern. Avoid reproducing screenshot-heavy SaaS interfaces inside them: each is an original motion study of a learning action. The workbench remains the hero's signature; the rest of the page now has a tighter narrative and a distinct ending. Do not add invented customer proof, scores or live-AI claims.
