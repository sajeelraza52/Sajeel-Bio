import { BarChart3, Globe, Image, Palette, Store, Wrench, type LucideIcon } from 'lucide-react';
import { InView } from '../components/motion-primitives/in-view';
import { Tilt } from '../components/motion-primitives/tilt';
import { BorderTrail } from '../components/motion-primitives/border-trail';
import SectionHeading from '../components/SectionHeading';

type Service = {
  icon: LucideIcon;
  name: string;
  desc: string;
  price: string;
  featured?: boolean;
};

const SERVICES: Service[] = [
  {
    icon: Image,
    name: 'Thumbnail Design',
    desc: 'Click-worthy YouTube thumbnails that stop the scroll and win the click.',
    price: 'From Rs 300',
    featured: true,
  },
  {
    icon: Globe,
    name: 'Portfolio Websites',
    desc: 'Cinematic one-page portfolios that feel like a film, not a template.',
    price: 'Rs 1,000–2,000',
  },
  {
    icon: Store,
    name: 'Shop Websites',
    desc: 'Online shops with admin panels, photo uploads and orders on WhatsApp.',
    price: 'From Rs 1,000',
  },
  {
    icon: BarChart3,
    name: 'SMM Panels',
    desc: 'Reseller panels with auto-orders, wallets, dual admin and live tracking.',
    price: 'Custom quote',
  },
  {
    icon: Wrench,
    name: 'Custom Tools',
    desc: 'WhatsApp link generators, QR tools, calculators — 100+ free tools and counting.',
    price: 'Free / Rs 199',
  },
  {
    icon: Palette,
    name: 'Branding',
    desc: 'Logos, brand kits and social identities for creators, shops and startups.',
    price: 'Custom quote',
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8">
      <SectionHeading label="Services" title="What I can build for you." />
      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <InView
            key={s.name}
            once
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Tilt rotationFactor={8} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#131316] p-6 transition-colors hover:border-amber-400/50 sm:p-7">
                {s.featured ? <BorderTrail className="bg-amber-400" size={70} /> : null}
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-white">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
                <p className="mt-5 font-display text-sm font-semibold uppercase tracking-wider text-amber-400">
                  {s.price}
                </p>
              </article>
            </Tilt>
          </InView>
        ))}
      </div>
    </section>
  );
}
