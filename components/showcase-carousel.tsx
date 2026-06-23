'use client';

import { motion } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export function ShowcaseCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    onSelect();

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  const screenshots = [
    '/screenshots/dashboard-1.png',
    '/screenshots/dashboard-2.png',
    '/screenshots/dashboard-3.png',
    '/screenshots/dashboard-5.png',
    '/screenshots/dashboard-6.png',
    '/screenshots/dashboard-9.png',
  ];

  return (
    <section className="relative py-24 overflow-hidden" id="showcase">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#ec4899] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block gradient-text text-sm font-semibold tracking-wider mb-4">
            DASHBOARD SHOWCASE
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Explore Our Interface
          </h2>
          <p className="text-gray-400 text-lg">
            Intuitive dashboards designed for maximum efficiency and ease of use
          </p>
        </motion.div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {screenshots.map((screenshot, idx) => (
                <div
                  key={idx}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_90%] lg:flex-[0_0_70%] px-4"
                >
                  <motion.div
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: selectedIndex === idx ? 1 : 0.5 }}
                    transition={{ duration: 0.3 }}
                    className="glass rounded-xl overflow-hidden aspect-video relative"
                  >
                    <Image
                      src={screenshot}
                      alt={`Dashboard screenshot ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 z-10 p-2 rounded-full glass hover:bg-white/10 transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 z-10 p-2 rounded-full glass hover:bg-white/10 transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mt-8"
        >
          {screenshots.map((_, idx) => (
            <button
              key={idx}
              onClick={() => emblaApi?.scrollToIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                selectedIndex === idx ? 'w-8 bg-[#ec4899]' : 'bg-gray-600'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
