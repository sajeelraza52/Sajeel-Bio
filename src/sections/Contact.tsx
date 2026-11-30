import { ArrowUp, Mail, MapPin, MessageCircle } from 'lucide-react';
import { Magnetic } from '../components/motion-primitives/magnetic';
import { InView } from '../components/motion-primitives/in-view';
import SectionHeading from '../components/SectionHeading';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 pb-10 pt-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading align="center" label="Contact" title="Let's build something incredible." />
        <InView
          once
          variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="mx-auto mt-6 max-w-xl text-center text-base leading-relaxed text-zinc-400 sm:text-lg">
            A thumbnail, a website, a shop or a full brand — message me on WhatsApp and
            let&apos;s start today. Half advance, delivery in a day.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic intensity={0.5} range={120}>
              <a
                href="https://wa.me/923061601587"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp — 0306 1601587
              </a>
            </Magnetic>
            <Magnetic intensity={0.5} range={120}>
              <a
                href="mailto:razasajeel52@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-amber-400 hover:text-amber-300"
              >
                <Mail className="h-4 w-4" />
                razasajeel52@gmail.com
              </a>
            </Magnetic>
          </div>
          <p className="mt-8 flex items-center justify-center gap-2 text-sm text-zinc-500">
            <MapPin className="h-4 w-4 text-amber-400" />
            Kotmiana, Sargodha, Pakistan
          </p>
        </InView>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-zinc-500 sm:flex-row">
        <p>
          © 2026 <span className="font-semibold text-zinc-300">Sajeel Raza</span> — Sajeel Mods
        </p>
        <p>Built with Motion Primitives + Framer Motion</p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-amber-300"
        >
          Back to top
          <ArrowUp className="h-4 w-4" />
        </a>
      </footer>
    </section>
  );
}
