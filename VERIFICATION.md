# Verification — 1 November 2026

Production static build and TypeScript check passed. Visual QA used the exported production output in Chrome, with one desktop/mobile inspection pass and one confirmation pass after corrections.

## Confirmed

- Home, Demo, Learn and Support at 1440×1000 and 390×844. Document scroll width matched viewport width on all eight route/size combinations.
- Instrument Sans Variable loaded locally on every route.
- Zero failed HTTP resources and zero page exceptions in the confirmation run.
- Client navigation Home → Demo → Learn succeeded using the static export.
- Folder preview dialog opens, traps focus, closes on Escape, and restores focus to its trigger after the exit transition.
- Mobile navigation opens and closes with Escape.
- Scripted questions produce the expected sample responses; scratchpad edits work.
- Review and alternate-approach stages render; the approach toggle changes the breakdown.
- Sample lesson answers show feedback and update this-visit completion.
- Support search filters answers; an unmatched query shows a reset action that restores all seven answers.
- Reduced-motion preference disables foliage animation.

## Corrections from the first pass

- Moved leaf shadows behind the hero text and controls to preserve legibility.
- Shortened review and learning headings to improve wrapping.
- Normalised nested Windows static-export segment filenames; the original files are retained. Navigation was confirmed after the correction.
- Enlarged conversation-mode controls to 44px.

## Boundaries

This is a marketing website with illustrative interactions. The actual AI interviewer, real assessment, authentication and product whiteboard belong to the existing product and are not connected here. No claims about pricing, customer counts or interview outcomes were added. Brand and product/support destinations still require founder input. A remote Site identity was registered, but source upload and publication were blocked by automatic approval review; no version was uploaded or deployed.
