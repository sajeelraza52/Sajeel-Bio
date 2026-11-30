import { MessageCircle } from 'lucide-react';
import { ScrollProgress } from './components/motion-primitives/scroll-progress';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Services from './sections/Services';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  return (
    <div
      id="top"
      className="grain relative min-h-screen overflow-x-clip bg-[#0a0a0b] font-body text-zinc-100"
    >
      <ScrollProgress className="fixed z-[70] bg-amber-400" />
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0b]/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="font-display text-lg font-bold tracking-tight text-white">
            SAJEEL <span className="text-amber-400">MODS</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="https://wa.me/923061601587"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.03]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </nav>
      </header>
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
