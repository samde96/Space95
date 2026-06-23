'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Globe } from 'lucide-react';

export function Footer() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="relative bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="text-muted-foreground text-sm text-center md:text-left">

            © {new Date().getFullYear()} Space95. All rights reserved.
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-end gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#9a3572]" />
              <span className="text-muted-foreground text-sm">andy@seychelles.sc</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#9a3572]" />
              <span className="text-muted-foreground text-sm">Victoria, Mahé, Seychelles</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#9a3572]" />
              <a 
                href="https://fleet.space95.sc" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-muted-foreground text-sm hover:text-[#9a3572] transition-colors"
              >
                fleet.space95.sc
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
