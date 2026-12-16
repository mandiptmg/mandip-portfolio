import { DynamicIcon } from '@/components/common/Icon';
import Reveal from '@/components/common/Reveal';
import SectionHeading from '@/components/common/SectionHeading';
import data from '@/data/whyChooseMe.json';

export default function WhyChooseMe() {
  return (
    <section id="why-choose-me" className="section-y bg-ink text-white" aria-label={data.title}>
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} intro={data.intro} invert />
        <ul className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <li key={item.id} className="bg-ink">
              <Reveal delay={(i % 3) * 0.08} className="group h-full p-8 transition-colors duration-500 hover:bg-white/[0.03] sm:p-10">
                <span className="mb-6 grid h-14 w-14 place-items-center border border-accent/40 text-accent transition duration-500 group-hover:bg-accent group-hover:text-ink">
                  <DynamicIcon name={item.icon} size={24} strokeWidth={1.5} />
                </span>
                <h3 className="text-xl !text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
