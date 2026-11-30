import { InView } from '../components/motion-primitives/in-view';
import { TextEffect } from '../components/motion-primitives/text-effect';

type SectionHeadingProps = {
  label: string;
  title: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({ label, title, align = 'left' }: SectionHeadingProps) {
  return (
    <InView
      once
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className={align === 'center' ? 'text-center' : ''}>
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-amber-400 sm:text-sm">
          {label}
        </p>
        <TextEffect
          per="word"
          preset="fade-in-blur"
          as="h2"
          className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          {title}
        </TextEffect>
      </div>
    </InView>
  );
}
