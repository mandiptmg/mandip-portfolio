import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import Button from "@/components/common/Button";
import LazyImage from "@/components/common/LazyImage";
import Reveal from "@/components/common/Reveal";
import about from "@/data/about.json";
import Skills from '@/components/sections/Skills';


function Stat({ value, suffix = "", label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="border-t border-ink/15 pt-6 dark:border-white/15">
      <p className="font-heading text-5xl text-ink dark:text-white sm:text-6xl">
        <span aria-label={`${value.toLocaleString("en-US")}${suffix}`}>
          {count.toLocaleString("en-US")}
          <span className="text-accent-dark dark:text-accent">{suffix}</span>
        </span>
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted dark:text-white/55">
        {label}
      </p>
    </div>
  );
}

export default function About({ showHeading = true }) {
  return (
    <section id="about" className="pt-20 sm:pt-28" aria-label={about.title}>
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                className="absolute -bottom-5 -right-5 h-full w-full border border-accent"
                aria-hidden="true"
              />
              <LazyImage
                src={about.image || "/images/photographer-portrait.jpg"}
                alt={about.imageAlt}
                width={900}
                height={1125}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="relative aspect-[4/5]"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              {showHeading && (
                <>
                  <p className="eyebrow mb-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-current" aria-hidden="true" />
                    {about.eyebrow}
                  </p>
                  <h2 className="text-4xl leading-[1.1] sm:text-5xl">
                    {about.title}
                  </h2>
                </>
              )}
              <p
                className={`${showHeading ? "mt-6" : ""} font-heading text-2xl text-ink dark:text-white`}
              >
                {about.name}
              </p>
              <p className="eyebrow mt-1">{about.role}</p>
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-6 space-y-4 text-base leading-relaxed text-muted dark:text-white/65 sm:text-lg"
            >
              {about.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </Reveal>

            <Reveal delay={0.15} className="mt-8 grid gap-8 sm:grid-cols-2">
              {[about.experience, about.approach].map((block) => (
                <div key={block.title}>
                  <h3 className="text-xl">{block.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted dark:text-white/60">
                    {block.text}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex items-center flex-wrap gap-4">
              <Button to={about.cta.link} variant="dark">
                {about.cta.label}
              </Button>

              <Button
                href={about.resume.link}
                variant="outlineAdaptive"
                download
              >
                {about.resume.label}
              </Button>
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
          {about.stats.map((stat) => (
            <Stat key={stat.id} {...stat} />
          ))}
        </dl>

      </div>
          <Skills />

    </section>
  );
}
