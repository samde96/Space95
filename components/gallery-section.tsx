'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

export function GallerySection() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const screenshots = [
    { id: 1, src: '/screenshots/dashboard-2.png', title: 'Vehicle Analytics' },
    { id: 2, src: '/screenshots/dashboard-3.png', title: 'Fuel Management' },
    { id: 3, src: '/screenshots/dashboard-4.png', title: 'User Tracking' },
    { id: 4, src: '/screenshots/dashboard-6.png', title: 'Maintenance Schedule' },
    { id: 5, src: '/screenshots/dashboard-7.png', title: 'Licensing Overview' },
    { id: 6, src: '/screenshots/dashboard-8.png', title: 'Vehicle Depreciation' },
    { id: 7, src: '/screenshots/dashboard-10.png', title: 'Contracts View' },
    { id: 8, src: '/screenshots/dashboard-11.png', title: 'Fleet Operations' },
    { id: 9, src: '/screenshots/dashboard-12.png', title: 'Quick Actions' },
    { id: 10, src: '/screenshots/dashboard-13.png', title: 'Dashboard Summary' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#06b6d4] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block gradient-text text-sm font-semibold tracking-wider mb-4">
            FEATURE GALLERY
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Platform Features in Action
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore all the powerful features our platform offers for fleet management
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {screenshots.map((screenshot, idx) => (
            <motion.div
              key={screenshot.id}
              variants={itemVariants}
              onClick={() => setSelectedIdx(idx)}
              className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg glass"
            >
              <Image
                src={screenshot.src}
                alt={screenshot.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center">
                <span className="text-primary-foreground font-semibold text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {screenshot.title}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedIdx !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedIdx(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-video rounded-lg overflow-hidden"
          >
            <Image
              src={screenshots[selectedIdx].src}
              alt={screenshots[selectedIdx].title}
              fill
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
