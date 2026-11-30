import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { TextEffect } from '../components/motion-primitives/text-effect';
import { TextLoop } from '../components/motion-primitives/text-loop';
import { Magnetic } from '../components/motion-primitives/magnetic';
import { Tilt } from '../components/motion-primitives/tilt';
import { AnimatedGroup } from '../components/motion-primitives/animated-group';
import { Spotlight } from '../components/motion-primitives/spotlight';
import { SpinningText } from '../components/motion-primitives/spinning-text';
import { GlowEffect } from '../components/motion-primitives/glow-effect';
import { BorderTrail } from '../components/motion-primitives/border-trail';
import { AVATARS as EMBEDDED } from '../lib/avatars';

const AVATARS = [
  { src: EMBEDDED.smile, mood: 'Smile' },
  { src: EMBEDDED.wink, mood: 'Wink' },
  { src: EMBEDDED.laugh, mood: 'Laugh' },
  { src: EMBEDDED.wow, mood: 'Amazed' },
];

const STATS = [
  { value: '10+', label: 'Live Websites' },
  { value: '100+', label: 'Free Tools' },
  { value: '5+', label: 'Years of Design' },
  { value: '100%', label: 'Ads-Free' },
];

export default function Hero() {
  const [mood, setMood] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setMood((m) => (m + 1) % AVATARS.length), 2200);
    return () => window.clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden">
      <Spotlight className="z-0" size={420} />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 sm:px-8 md:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Sajeel Raza — Sargodha, Pakistan
          </p>
          <h1 className="mt-6 font-display text-[17vw] font-bold leading-[0.92] tracking-tight sm:text-[7.5rem]">
            <TextEffect per="char" preset="fade-in-blur" as="span" className="block text-white">
              SAJEEL
            </TextEffect>
            <TextEffect
              per="char"
              preset="fade-in-blur"
              delay={0.25}
              as="span"
              className="gold-text block"
            >
              RAZA
            </TextEffect>
          </h1>
          <div className="mt-6 flex items-center gap-3 font-display text-xl font-medium sm:text-2xl">
            <span className="text-zinc-400">I build</span>
            <TextLoop interval={2.2} className="text-amber-400">
              <span>websites.</span>
              <span>thumbnails.</span>
              <span>free tools.</span>
              <span>brands.</span>
            </TextLoop>
          </div>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Web developer, thumbnail designer and founder of Sajeel Mods. I turn ideas into
            websites, tools and brands people remember — cinematic, ads-free, delivered in a day.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic intensity={0.5} range={120}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-black transition-transform hover:scale-[1.03]"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>
            <Magnetic intensity={0.5} range={120}>
              <a
                href="https://wa.me/923061601587"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-amber-400 hover:text-amber-300"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Me
              </a>
            </Magnetic>
          </div>
          <AnimatedGroup
            preset="blur-slide"
            className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-3xl font-bold text-white sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-zinc-500">{s.label}</p>
              </div>
            ))}
          </AnimatedGroup>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          <GlowEffect
            colors={['#eab308', '#b45309', '#78350f']}
            mode="breathe"
            blur="soft"
            className="opacity-60"
          />
          <Tilt rotationFactor={12} className="relative">
            <button
              type="button"
              onClick={() => setMood((m) => (m + 1) % AVATARS.length)}
              className="relative block w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#131316] text-left"
              aria-label="Change avatar mood"
            >
              <BorderTrail className="bg-amber-400" size={90} />
              <img
                src={AVATARS[mood].src}
                alt={`Sajeel Raza — ${AVATARS[mood].mood}`}
                className="aspect-square w-full object-cover"
                draggable={false}
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-amber-300 backdrop-blur">
                {AVATARS[mood].mood} — tap to change
              </span>
            </button>
          </Tilt>
          <div className="absolute -right-2 -top-6 sm:-right-6">
            <SpinningText
              radius={5}
              fontSize={0.85}
              duration={14}
              className="h-28 w-28 text-amber-300"
            >
              SAJEEL MODS • 3D PORTFOLIO •
            </SpinningText>
          </div>
        </div>
      </div>
      <div className="relative z-10 flex justify-center pb-8">
        <a
          href="#about"
          className="flex flex-col items-center gap-1 text-xs uppercase tracking-[0.25em] text-zinc-500 transition-colors hover:text-amber-300"
        >
          Scroll
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
