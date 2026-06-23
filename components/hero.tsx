'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  // @ts-ignore
    return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-12">
 <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/herobg_1.png')", }} />
  <div className="absolute inset-0 bg-black/30" />

<motion.div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full" variants={containerVariants} initial="hidden" animate="visible" >
        {/* Heading */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2, }} className="text-6xl md:text-7xl lg:text-8xl font-black leading-none text-balance text-white mb-3" >
          Simplify Your Fleet Management with <span className="text-[#f97afa]">Space95</span>  
        </motion.h1>
     

<motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    delay: 0.4,
  }}
  className="max-w-3xl mx-auto text-lg md:text-xl text-white/80 leading-relaxed mb-8"
>
  One connected web-based platform for live vehicle status mapping,
  automated daily safety inspections, coupon fuel audit control,
  and comprehensive certified repair lifecycles.
</motion.p>

          <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-4"
        >
          
          <button 
          onClick={() => window.location.href = '#contact'}
          className="px-8 py-3 rounded-lg font-semibold text-white gradient-primary hover:shadow-2xl hover:shadow-pink-500/50 transition-all duration-300">
           Book Demo
          </button>
        </motion.div>

        {/* Dashboard image */}
        <motion.div
          variants={itemVariants}
          className="relative w-full max-w-4xl mx-auto"
        >
          <div className="overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
            <Image
              src="/screenshots/dashboard-1.png"
              alt="Fleet Management Dashboard"
              width={1200}
              height={700}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero