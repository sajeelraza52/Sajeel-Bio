import { Mail, MapPin, MessageCircle, Zap } from 'lucide-react';
import { InView } from '../components/motion-primitives/in-view';
import { Tilt } from '../components/motion-primitives/tilt';
import { BorderTrail } from '../components/motion-primitives/border-trail';
import SectionHeading from '../components/SectionHeading';
import { AVATARS } from '../lib/avatars';

const CHIPS = [
  'YouTube Thumbnails',
  'Portfolio Websites',
  'SMM Panels',
  'Free Tools',
  'Brand Kits',
];

const FACTS = [
  { icon: MapPin, label: 'Based in', value: 'Sargodha, Pakistan' },
  { icon: MessageCircle, label: 'WhatsApp', value: '0306 1601587' },
  { icon: Mail, label: 'Email', value: 'sajeelmods@gmail.com' },
  { icon: Zap, label: 'Delivery', value: 'Most sites in 1 day' },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading label="About Me" title="Ideas into websites people remember." />
          <InView
            once
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              I&apos;m Sajeel Raza, a self-taught designer and developer from Sargodha.
              For 5+ years I&apos;ve been designing YouTube thumbnails, building cinematic
              websites and shipping free tools for creators — all under my brand, Sajeel Mods.
              No ads, no shortcuts: just work that looks expensive and feels personal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {CHIPS.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-zinc-300"
                >
                  {chip}
                </span>
              ))}
            </div>
          </InView>
        </div>

        <InView
          once
          variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Tilt rotationFactor={10} className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#131316] p-6 sm:p-8">
              <BorderTrail className="bg-amber-400" size={80} />
              <div className="flex items-center gap-5">
                <img
                  src={AVATARS.wow}
                  alt="Sajeel Raza"
                  className="h-20 w-20 rounded-2xl object-cover sm:h-24 sm:w-24"
                  draggable={false}
                />
                <div>
                  <p className="font-display text-2xl font-bold text-white">Sajeel Raza</p>
                  <p className="mt-1 text-sm text-amber-400">Founder, Sajeel Mods</p>
                  <p className="mt-1 text-sm text-zinc-500">Web Developer &amp; Designer</p>
                </div>
              </div>
              <ul className="mt-8 space-y-4">
                {FACTS.map((f) => (
                  <li key={f.label} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                      <f.icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm text-zinc-500">{f.label}</span>
                    <span className="ml-auto text-right text-sm font-medium text-zinc-200">
                      {f.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Tilt>
        </InView>
      </div>
    </section>
  );
}
