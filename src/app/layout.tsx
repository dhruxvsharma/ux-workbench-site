import type { Metadata } from 'next';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import { SiteShell } from '@/components/site';

export const metadata: Metadata = {
  metadataBase: new URL('https://ux-workbench-practice-dhruv.leftcello.chatgpt.site'),
  title: { default: 'Workbench — A little practice. A clearer process.', template: '%s — Workbench' },
  description: 'Practise UX whiteboarding interviews with an AI interviewer, get feedback on your process, and explore other ways to solve the same problem.',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
