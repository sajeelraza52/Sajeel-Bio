import { ArrowUpRight, Sparkles, Wrench, type LucideIcon } from 'lucide-react';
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
    name: 'Emotions Portfolio',
    desc: 'Portfolio with a Pixar-style 3D avatar that changes mood on tap.',
    tags: ['Portfolio', '3D Avatar'],
    url: 'https://sajeel-bio.vercel.app',
    icon: Sparkles,
    gradient: 'from-rose-500 via-red-600 to-rose-800',
    glow: ['#f43f5e', '#881337'],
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
