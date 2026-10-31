'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useId } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { practiceHref } from '@/lib/config';

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={`arrow-slot ${diagonal ? 'diagonal' : ''}`} aria-hidden="true">{[0, 1].map(i => <svg key={i} viewBox="0 0 24 24" fill="none"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>)}</span>;
}
export function Mark() { return <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M5 5v22h22M12 5v22M20 5v22M5 12h22M5 20h22M6 26 26 6" stroke="currentColor" strokeWidth="1.5" /></svg>; }
export function ActionLink({ href = practiceHref, children, secondary = false, dark = false }: { href?: string; children: React.ReactNode; secondary?: boolean; dark?: boolean }) {
  return <Link href={href} className={`button ${secondary ? 'secondary' : ''} ${dark ? 'dark' : ''}`}>{children}<Arrow /></Link>;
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
  const path = usePathname(); const [menu, setMenu] = useState(false);
  useEffect(() => { setMenu(false); }, [path]);
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
  const links = [{ href: '/#how-it-works', title: 'How it works' }, { href: '/demo/', title: 'The demo' }, { href: '/learn/', title: 'Learn' }];
  return <MotionConfig reducedMotion="user" transition={{ ease: [.22, 1, .36, 1], duration: .32 }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header ${path === '/' ? 'on-mat' : ''}`}>
      <Link className="brand" href="/" aria-label="Workbench home"><Mark /><span>workbench</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(l => <Link key={l.href} className={path === l.href ? 'current' : ''} href={l.href}>{l.title}<span /></Link>)}</nav>
      <Link className="header-cta" href={practiceHref}>Take a seat<Arrow /></Link>
      <button className={`menu-toggle icon-button ${menu ? 'is-open' : ''}`} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}><span /><span /></button>
    </header>
    <AnimatePresence>{menu && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{links.map(l => <Link key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.title}<Arrow /></Link>)}<Link href="/support/" onClick={() => setMenu(false)}>Support<Arrow /></Link></motion.nav>}</AnimatePresence>
    {children}
    <footer className="site-footer">
      <div className="footer-top"><div><span className="footer-caption">There’s room for another attempt.</span><h2>Good thinking<br />takes practice.</h2><ActionLink>Try a practice round</ActionLink></div><div className="footer-note"><svg viewBox="0 0 100 100" fill="none" aria-hidden="true"><path d="M15 66c30-38 63-36 61-11-2 16-31 25-37 11-10-23 39-53 50-36M75 30l14-1 1 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><p>A place to make a start,<br />change your mind,<br />and try again.</p></div></div>
      <div className="footer-bottom"><Link className="brand" href="/"><Mark /><span>workbench</span></Link><nav aria-label="Footer navigation"><Link href="/demo/">Demo</Link><Link href="/learn/">Learn</Link><Link href="/support/">Support</Link></nav><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top<Arrow diagonal /></button></div>
      <div className="footer-ruler" aria-hidden="true" />
    </footer>
  </MotionConfig>;
}
