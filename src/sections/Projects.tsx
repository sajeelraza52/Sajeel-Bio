import { ArrowUpRight, Droplets, Layers, ShoppingBag, Sparkles, UtensilsCrossed, Wrench, type LucideIcon } from 'lucide-react';
import { InView } from '../components/motion-primitives/in-view';
import { Tilt } from '../components/motion-primitives/tilt';
import { GlowEffect } from '../components/motion-primitives/glow-effect';
import SectionHeading from '../components/SectionHeading';

type Project = {
  name: string;
  desc: string;
  tags: string[];
  url?: string;
  icon: LucideIcon;
  gradient: string;
  glow: string[];
};

const PROJECTS: Project[] = [
  {
    name: 'Sajeel Toolkit',
    desc: '100+ free tools & courses with a Rs 199 lifetime login. My live business.',
    tags: ['Tools', 'Firebase', 'Payments'],
    url: 'https://sajeel-toolkit-ofc.vercel.app',
    icon: Wrench,
    gradient: 'from-amber-500 via-yellow-600 to-amber-800',
    glow: ['#eab308', '#b45309'],
  },
  {
    name: 'Kotmiana Blood Donors',
    desc: 'Village blood-donor community — find a donor in minutes, save a life.',
    tags: ['Community', 'Firebase'],
    url: 'https://kotmiana-blood-donors.vercel.app',
    icon: Droplets,
    gradient: 'from-red-500 via-rose-600 to-red-800',
    glow: ['#ef4444', '#991b1b'],
  },
  {
    name: 'Gloria Bite',
    desc: 'Luxury restaurant website with a quiet-luxury feel and cinematic intro.',
    tags: ['Restaurant', 'Luxury'],
    url: 'https://gloria-bite.vercel.app',
    icon: UtensilsCrossed,
    gradient: 'from-stone-400 via-stone-600 to-stone-800',
    glow: ['#a8a29e', '#57534e'],
  },
  {
    name: 'Emotions Portfolio',
    desc: 'Portfolio with a Pixar-style 3D avatar that changes mood on tap.',
    tags: ['Portfolio', '3D Avatar'],
    url: 'https://sajeel-bio.vercel.app',
    icon: Sparkles,
    gradient: 'from-rose-500 via-red-600 to-rose-800',
    glow: ['#f43f5e', '#881337'],
  },
  {
    name: 'Saad Jutt SMM Panel',
    desc: '250 services, auto-orders, dual admin and wallet system. Hidden supplier: me.',
    tags: ['SMM', 'Automation'],
    url: 'https://saad-jutt-smm-panel.vercel.app',
    icon: Layers,
    gradient: 'from-violet-500 via-purple-600 to-violet-800',
    glow: ['#8b5cf6', '#4c1d95'],
  },
  {
    name: 'Aliyan Balloons',
    desc: 'Balloon shop with admin panel, photo uploads and orders on WhatsApp.',
    tags: ['Shop', 'Admin Panel'],
    icon: ShoppingBag,
    gradient: 'from-pink-500 via-fuchsia-600 to-pink-800',
    glow: ['#ec4899', '#831843'],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading label="Projects" title="Work I'm proud of." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <InView
            key={p.name}
            once
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Tilt rotationFactor={8} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#131316] transition-colors hover:border-amber-400/50">
                <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                  <GlowEffect colors={p.glow} mode="pulse" blur="soft" className="opacity-50" />
                  <p.icon className="absolute bottom-4 left-5 h-8 w-8 text-white/90" />
                  <span className="absolute right-5 top-4 font-display text-5xl font-bold text-white/25">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-wider text-amber-400 transition-colors hover:text-amber-300"
                    >
                      Visit Live
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="mt-5 font-display text-sm font-semibold uppercase tracking-wider text-zinc-500">
                      Client Project
                    </span>
                  )}
                </div>
              </article>
            </Tilt>
          </InView>
        ))}
      </div>
    </section>
  );
}
