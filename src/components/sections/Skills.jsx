import { useRef, useState } from 'react';
import {
  motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion,
  useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion';
import { Accessibility, Activity, Code, Cpu, KeyRound, Pause, Play, RefreshCw, ScanEye, Webhook, Workflow } from 'lucide-react';
import { FaJava } from 'react-icons/fa6';
import SectionHeading from '@/components/common/SectionHeading';
import {
  SiCss, SiFigma, SiGit, SiGithub, SiGooglechrome, SiGraphql, SiHtml5, SiJavascript, SiJest,
  SiJson, SiJsonwebtokens, SiLaravel, SiLighthouse, SiMongodb, SiMui, SiMysql, SiNextdotjs,
  SiPhp, SiPostgresql, SiPostman, SiReact, SiReactquery, SiRedux, SiSass, SiSentry,
  SiSpringboot, SiStorybook, SiTailwindcss, SiTestinglibrary, SiTypescript, SiVite, SiWebpack,
} from 'react-icons/si';
import { TbMasksTheater } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';
import skills from '@/data/skills.json';

const ICONS = {
  'JavaScript (ES6+)': SiJavascript, TypeScript: SiTypescript, HTML5: SiHtml5, CSS3: SiCss,
  PHP: SiPhp, Java: FaJava, 'React.js': SiReact, 'Next.js': SiNextdotjs,
  'Tailwind CSS': SiTailwindcss, 'Material UI': SiMui, 'Sass / SCSS': SiSass,
  'Redux Toolkit': SiRedux, 'TanStack Query': SiReactquery, Laravel: SiLaravel,
  'Spring Boot': SiSpringboot, MySQL: SiMysql, MongoDB: SiMongodb, PostgreSQL: SiPostgresql,
  JWT: SiJsonwebtokens, 'OAuth 2.0': KeyRound, 'REST APIs': Webhook, GraphQL: SiGraphql,
  JSON: SiJson, Postman: SiPostman, Jest: SiJest, 'React Testing Library': SiTestinglibrary,
  Playwright: TbMasksTheater, Lighthouse: SiLighthouse, 'Core Web Vitals': Activity,
  'Chrome DevTools': SiGooglechrome, 'Web Workers': Cpu, WCAG: Accessibility, ARIA: ScanEye,
  Git: SiGit, GitHub: SiGithub, 'VS Code': VscVscode, Figma: SiFigma, Vite: SiVite,
  Webpack: SiWebpack, Storybook: SiStorybook, Sentry: SiSentry, 'Agile Scrum': RefreshCw,
  'CI/CD': Workflow,
};

const all = skills.groups.flatMap((group) => group.items);
const rows = [0, 1, 2].map((r) => all.filter((_, i) => i % 3 === r));

const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function SkillIcon({ name }) {
  const Icon = ICONS[name] || Code;

  return (
    <div className="group flex w-28 shrink-0 flex-col items-center">
      <span className="grid h-16 w-16 place-items-center rounded-full border border-white/10 text-white/60 transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
        <Icon size={28} aria-hidden="true" />
      </span>
      <span className="mt-3 h-8 text-center text-xs leading-4 text-white opacity-0 transition duration-200 group-hover:opacity-100 [@media(hover:none)]:opacity-60">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ items, direction, velocity }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const [hovered, setHovered] = useState(false);
  const progress = useMotionValue(0);
  const x = useTransform(progress, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (!inView || hovered) return;
    const boost = 1 + Math.min(Math.abs(velocity.get()) / 500, 3);
    progress.set(progress.get() + direction * 1.6 * boost * (Math.min(delta, 50) / 1000));
  });

  return (
    <div
      ref={ref}
      className="overflow-hidden pt-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {[...items, ...items].map((name, i) => (
          <SkillIcon key={`${name}-${i}`} name={name} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Skills() {
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const isStatic = reduceMotion || paused;

  return (
    <section id="skills" className="overflow-hidden bg-ink pb-16 pt-20 sm:pt-28 mt-16 text-white" aria-labelledby="skills-title">
      <div className="container-x text-center">
       
         <SectionHeading eyebrow={skills.eyebrow} title={skills.title} intro={skills.intro} invert />
      </div>


      <div className="mx-auto mt-14 max-w-6xl">
        {isStatic ? (
          <ul className="flex flex-wrap justify-center gap-y-3">
            {all.map((name) => (
              <li key={name}>
                    <SkillIcon name={name} />
              </li>
            ))}
          </ul>
        ) : (
          <>
            <ul className="sr-only">
              {all.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <div aria-hidden="true">
              {rows.map((items, i) => (
                <MarqueeRow key={i} items={items} direction={i % 2 ? 1 : -1} velocity={velocity} />
              ))}
            </div>
          </>
        )}
      </div>

      {!reduceMotion && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play skills animation' : 'Pause skills animation'}
          className="mx-auto mt-6 grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:border-accent hover:text-accent"
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      )}
    </section>
  );
}