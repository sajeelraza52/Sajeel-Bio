import { Sparkles } from 'lucide-react';
import { InfiniteSlider } from '../components/motion-primitives/infinite-slider';

const ITEMS = [
  'Web Design',
  'Thumbnails',
  '3D Portfolios',
  'SMM Panels',
  'Custom Tools',
  'Branding',
  'Blood Donors',
  'Restaurants',
];

export default function Marquee() {
  return (
    <section className="relative overflow-hidden py-6" aria-hidden="true">
      <div className="-mx-4 -rotate-1 border-y border-amber-400/20 bg-amber-400 py-4">
        <InfiniteSlider gap={32} speed={45}>
          {ITEMS.map((item) => (
            <span
              key={item}
              className="flex items-center gap-8 font-display text-lg font-bold uppercase tracking-wider text-black sm:text-xl"
            >
              {item}
              <Sparkles className="h-5 w-5" />
            </span>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
}
