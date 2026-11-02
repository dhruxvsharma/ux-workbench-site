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
  const path = usePathname(); const [menu, setMenu] = useState(false); const [hovered, setHovered] = useState<string | null>(null); const [compact, setCompact] = useState(path !== '/'); const menuToggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { setMenu(false); setHovered(null); }, [path]);
  useEffect(() => { const update = () => setCompact(path !== '/' || window.scrollY > Math.min(560, window.innerHeight * .62)); update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); }; }, [path]);
  useEffect(() => { const h = (e: KeyboardEvent) => { if (e.key === 'Escape' && menu) { setMenu(false); menuToggle.current?.focus(); } }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, [menu]);
  const links = [{ href: '/#how-it-works', title: 'Practice' }, { href: '/learn/', title: 'Learn' }, { href: '/support/', title: 'Support' }];
  const active = path.startsWith('/learn') ? '/learn/' : path.startsWith('/support') ? '/support/' : '/#how-it-works';
  return <MotionConfig reducedMotion="user" transition={{ ease: [.22, 1, .36, 1], duration: .32 }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.header layoutRoot className={`site-header ${path === '/' ? 'on-mat' : ''} ${compact ? 'is-compact' : 'is-expanded'}`}>
      <Link className="brand" href="/" aria-label="Workbench home"><span className="brand-tile"><Mark /></span><span>workbench</span></Link>
      <LayoutGroup id="navigation"><nav className="desktop-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>{links.map(l => <Link key={l.href} className={active === l.href ? 'current' : ''} href={l.href} onMouseEnter={() => setHovered(l.href)} onFocus={() => setHovered(l.href)} onBlur={() => setHovered(null)}>{(hovered || active) === l.href && <motion.span className="nav-highlight" layoutId="nav-highlight" transition={{ type: 'spring', stiffness: 420, damping: 35 }} />}<span className="nav-label">{l.title}</span></Link>)}</nav></LayoutGroup>
      <Link className="header-cta" href={practiceHref}><span>Try a round</span><Arrow diagonal /></Link>
      <button ref={menuToggle} className={`menu-toggle icon-button ${menu ? 'is-open' : ''}`} aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-navigation" onClick={() => setMenu(!menu)}><span /><span /></button>
    </motion.header>
    <AnimatePresence>{menu && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{links.map(l => <Link key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.title}<Arrow /></Link>)}</motion.nav>}</AnimatePresence>
    {children}
    <footer className="site-footer">
      <div className="closing-scene mat"><div className="footer-grain" aria-hidden="true"/><div className="file-tree" aria-hidden="true"><svg viewBox="0 0 1000 320" fill="none"><path d="M30 210c135-118 230 68 358-38S625 78 762 164s143 9 216-65"/><path d="M239 184c6-74 67-90 104-143M534 118c-10 78 45 120 111 153M762 164c-11-53 18-101 75-132"/></svg><span className="file-node node-a">questions/</span><span className="file-node node-b">assumptions.md</span><span className="file-node node-c">trade-offs.fig</span><span className="file-node node-d">next-attempt/</span></div><div className="closing-copy"><span className="footer-kicker">Your thinking, with somewhere to go.</span><h2>Come with a question.<br /><em>Leave with a next step.</em></h2><p>Your next interview doesn’t have to be your next rehearsal.</p><ActionLink>Start a practice round</ActionLink></div></div>
      <div className="footer-links wrap"><div className="footer-brand"><Link className="brand" href="/"><span className="brand-tile"><Mark /></span><span>workbench</span></Link><p>A little space to practise<br />the way you think.</p></div><nav aria-label="Practice links"><span>Find your feet</span><Link href="/demo/">Try the demo</Link><Link href="/#how-it-works">How practice works</Link><Link href="/demo/?step=approaches">Explore other approaches</Link></nav><nav aria-label="Learning links"><span>Keep learning</span><Link href="/learn/">The learning path</Link><Link href="/learn/">Sample lessons</Link><Link href="/demo/?step=review">Understand your review</Link></nav><nav aria-label="Help links"><span>A little guidance</span><Link href="/support/">Support</Link><Link href="/#questions">Common questions</Link><Link href="/support/">About the practice</Link></nav></div>
      <div className="footer-bottom wrap"><span>For the messy middle of design.</span><span>Think. Try. Try again.</span><button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top<Arrow diagonal /></button></div>
    </footer>
  </MotionConfig>;
}
