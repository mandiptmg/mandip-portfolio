import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Autoplay, Keyboard, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';
import { cn } from '@/utils/helpers';
import data from '@/data/testimonials.json';

import 'swiper/css';
import 'swiper/css/pagination';

function Stars({ rating }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={16}
          aria-hidden="true"
          className={cn(n <= rating ? 'fill-accent text-accent' : 'text-muted/40 dark:text-white/20')}
        />
      ))}
    </div>
  );
}

const navButton =
  'grid h-11 w-11 place-items-center rounded-full border border-ink/25 text-ink transition hover:border-accent-dark hover:bg-accent hover:text-ink dark:border-white/25 dark:text-white dark:hover:border-accent';

export default function Testimonials() {
  const [swiper, setSwiper] = useState(null);

  return (
    <section id="testimonials" className="section-y" aria-label={data.title}>
      <div className="container-x">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} />

        <Reveal>
          <Swiper
            modules={[A11y, Autoplay, Keyboard, Pagination]}
            onSwiper={setSwiper}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
            pagination={{ clickable: true }}
            keyboard={{ enabled: true }}
            autoplay={{ delay: 6500, pauseOnMouseEnter: true, disableOnInteraction: false }}
            rewind
            className="!pb-14"
          >
            {data.items.map((t) => (
              <SwiperSlide key={t.id}>
                <figure className="flex h-full flex-col border border-ink/10 bg-white p-8 dark:border-white/10 dark:bg-white/[0.04] sm:p-10">
                  <Quote size={30} strokeWidth={1.25} className="mb-5 text-accent-dark dark:text-accent" aria-hidden="true" />
                  <Stars rating={t.rating} />
                  <blockquote className="mt-5 flex-1 font-heading text-lg leading-relaxed text-ink dark:text-white/90">
                    “{t.feedback}”
                  </blockquote>
                  <figcaption className="mt-8 border-t border-ink/10 pt-5 dark:border-white/10">
                    <p className="font-medium text-ink dark:text-white">{t.name}</p>
                    <p className="mt-0.5 text-sm text-muted dark:text-white/55">
                      {t.designation}, {t.company}
                    </p>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>

        <div className="mt-4 flex justify-center gap-3">
          <button type="button" className={navButton} aria-label="Previous testimonial" onClick={() => swiper?.slidePrev()}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" className={navButton} aria-label="Next testimonial" onClick={() => swiper?.slideNext()}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
