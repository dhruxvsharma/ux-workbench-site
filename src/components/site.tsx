'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useId } from 'react';
import { AnimatePresence, motion, MotionConfig, LayoutGroup } from 'motion/react';
import { practiceHref } from '@/lib/config';

export function Arrow({ diagonal = false }: { diagonal?: boolean }) { return <span className={`arrow-slot ${diagonal ? 'diagonal' : ''}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" /></svg></span>; }
export function Mark() { return <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 5v22h22M12 5v22M20 5v22M5 12h22M5 20h22M6 26 26 6" stroke="currentColor" strokeWidth="1.5" /></svg>; }
export function ActionLink({ href = practiceHref, children, secondary = false, dark = false }: { href?: string; children: React.ReactNode; secondary?: boolean; dark?: boolean }) {
  return <Link href={href} className={`button ${secondary ? 'secondary' : ''} ${dark ? 'dark' : ''}`}><span className="button-label"><span>{children}</span><span aria-hidden="true">{children}</span></span><span className="button-orb"><Arrow /></span></Link>;
}
export function Dialog({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null); const titleId = useId();
  useEffect(() => {
    const previous = document.activeElement as HTMLElement; const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; ref.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const els = ref.current?.querySelectorAll<HTMLElement>('button, a[href], input, textarea, [tabindex="0"]');
        if (!els?.length) return; const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === ref.current)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handler);
    return () => { document.body.style.overflow = overflow; document.removeEventListener('keydown', handler); previous?.focus(); };
  }, [onClose]);
  return <motion.div className="dialog-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
    <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={titleId} className="dialog-paper" initial={{ y: 22, scale: .98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 12, scale: .98 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }} onClick={e => e.stopPropagation()}>
      <div className="dialog-top"><span className="small-caption">A look inside</span><button className="icon-button close-button" onClick={onClose} aria-label="Close preview"><span /><span /></button></div>
      <h2 id={titleId}>{title}</h2>{children}
    </motion.div>
  </motion.div>;
}
export const faqs = [
  { q: 'What happens in a practice interview?', a: 'You work through a timed design challenge with an AI interviewer. Ask clarifying questions, explain your assumptions, and talk through your decisions using text or voice. The interviewer can introduce constraints as the session develops.' },
  { q: 'Do I have to use the built-in whiteboard?', a: 'You can work on the built-in whiteboard or submit a Figma or FigJam link if that is where you are most comfortable working.' },
  { q: 'What does the review look at?', a: 'The review considers your process: how you clarify the problem, state assumptions, document your thinking, and explain decisions. You receive scores, written feedback, and suggestions for improvement.' },
  { q: 'Is there one right solution?', a: 'No. A brief can lead to several valid approaches. Expert and community solutions help you explore different priorities, assumptions, and workflows rather than copy a single answer.' },
  { q: 'Can I use this if I’m new to UX?', a: 'Yes. You choose your experience level during onboarding, and the lesson-based learning material introduces the thinking behind the practice. Expert solutions are available at your selected level.' },
  { q: 'How are community solutions organised?', a: 'Community submissions can receive upvotes and are also associated with review scores. Use them to explore how other people approached the brief; a high rank does not make a solution the only valid one.' },
  { q: 'Is the demo a live AI interview?', a: 'This website’s demo is a scripted illustration of the flow. It does not connect to an AI interviewer, record your voice, upload your work, or produce a real assessment.' },
];
export function FAQ({ limit }: { limit?: number }) { return <div className="faq-list">{faqs.slice(0, limit).map(f => <details key={f.q}><summary>{f.q}<span className="plus" aria-hidden="true" /></summary><p>{f.a}</p></details>)}</div>; }
export function SiteShell({ children }: { children: React.ReactNode }) {
  const path = usePathname(); const [menu, setMenu] = useState(false); const [hovered, setHovered] = useState<string | null>(null); const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMenu(false); setHovered(null); }, [path]);
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === 'Escape' && menu) { setMenu(false); menuToggle.current?.focus(); } }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [menu]);
  const links = [{ href: '/#how-it-works', title: 'Practice' }, { href: '/learn/', title: 'Learn' }, { href: '/support/', title: 'Support' }];
  const active = path.startsWith('/learn') ? '/learn/' : path.startsWith('/support') ? '/support/' : '/#how-it-works';
  return <MotionConfig reducedMotion="user" transition={{ ease: [.22, 1, .36, 1], duration: .32 }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.header layoutRoot className={`site-header ${path === '/' ? 'on-mat' : ''}`}>
      <Link className="brand" href="/" aria-label="Workbench home"><span className="brand-tile"><Mark /></span><span>workbench</span></Link>
      <LayoutGroup id="navigation"><nav className="desktop-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>{links.map(l => <Link key={l.href} className={active === l.href ? 'current' : ''} href={l.href} onMouseEnter={() => setHovered(l.href)} onFocus={() => setHovered(l.href)} onBlur={() => setHovered(null)}>{(hovered || active) === l.href && <motion.span className="nav-highlight" layoutId="nav-highlight" transition={{ type: 'spring', stiffness: 420, damping: 35 }} />}<span className="nav-label">{l.title}</span></Link>)}</nav></LayoutGroup>
      <Link className="header-cta" href={practiceHref}><span>Try a round</span><Arrow diagonal /></Link>
      <button ref={menuToggle} className={`menu-toggle icon-button ${menu ? 'is-open' : ''}`} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}><span /><span /></button>
    </motion.header>
    <AnimatePresence>{menu && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{links.map(l => <Link key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.title}<Arrow /></Link>)}</motion.nav>}</AnimatePresence>
    {children}
    <footer className="site-footer">
      <div className="closing-scene">
        <svg className="closing-landscape" viewBox="0 0 1440 520" fill="none" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#e8f0e7"/><stop offset="1" stopColor="#f8f9f2"/></linearGradient><linearGradient id="hill" x2="1" y2="1"><stop stopColor="#bdcfad"/><stop offset="1" stopColor="#e8edde"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h1440v520H0z"/><circle cx="1130" cy="126" r="51" fill="#f9edc3"/><path d="M0 390c145-108 229-69 347-7s215 69 369 3 230-63 389 5 224 21 335-21v150H0Z" fill="#e5ecd9"/><path d="M0 429c185-118 275-56 391 5s235 49 369-6 248-38 386 3 217 43 294-9v98H0Z" fill="url(#hill)"/><path d="M0 465c190-35 235 64 433 29 135-24 227-43 361-6 193 52 287-53 646-13v45H0Z" fill="#9bb48d"/><g stroke="#729365" strokeWidth="1" opacity=".35"><path d="M-20 455c157-68 273 56 433 28M-15 468c157-68 273 56 433 28M-10 481c157-68 273 56 433 28M1040 445c148-39 238 20 417-2M1040 458c148-39 238 20 417-2M1040 471c148-39 238 20 417-2"/></g><g stroke="#7c9471" strokeWidth="1.1" opacity=".6"><path d="m145 374 1 24m-9-17 9 6 8-11M1290 395l1 28m-8-19 9 7 9-14M182 456l1 19m-7-15 7 5 6-9"/></g><path d="m109 197 68-17-35 48-8-23-25-8Zm25 8 43-25" fill="#fbfcf4" stroke="#c5d1bd" strokeWidth="1.2"/><path d="M63 247c10-27 33-47 58-42" stroke="#a7b99b" strokeWidth="1.2" strokeDasharray="3 5"/><path d="M1224 218c13-16 28-19 39-6m-16 1c8-10 19-13 29-5" stroke="#84977b" strokeWidth="1.3" strokeLinecap="round"/></svg>
        <div className="closing-copy"><h2>Come with a question.<br /><em>Leave with a next step.</em></h2><p>Your next interview doesn’t have to be your next rehearsal.</p><ActionLink dark>Find your starting point</ActionLink></div>
      </div>
      <div className="footer-links wrap"><div className="footer-brand"><Link className="brand" href="/"><span className="brand-tile"><Mark /></span><span>workbench</span></Link><p>A little space to practise<br />the way you think.</p></div><nav aria-label="Practice links"><span>Find your feet</span><Link href="/demo/">Try the demo</Link><Link href="/#how-it-works">How practice works</Link><Link href="/demo/?step=approaches">Explore other approaches</Link></nav><nav aria-label="Learning links"><span>Keep learning</span><Link href="/learn/">The learning path</Link><Link href="/learn/">Sample lessons</Link><Link href="/demo/?step=review">Understand your review</Link></nav><nav aria-label="Help links"><span>A little guidance</span><Link href="/support/">Support</Link><Link href="/#questions">Common questions</Link><Link href="/support/">About the practice</Link></nav></div>
      <div className="footer-bottom wrap"><span>For the messy middle of design.</span><span>Think. Try. Try again.</span><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top<Arrow diagonal /></button></div>
    </footer>
  </MotionConfig>;
}
