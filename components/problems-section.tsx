'use client';

import { motion } from 'framer-motion';
import { AlertCircle, MapPin, TrendingDown, Clock } from 'lucide-react';

export function ProblemsSection() {
  const problems = [
    {
      icon: AlertCircle,
      title: 'Lack of Real-Time Visibility',
      description: 'Struggle to track vehicle locations and status in real-time across your entire fleet.',
      color: 'from-[#ef4444] to-[#f43f5e]',
    },
    {
      icon: TrendingDown,
      title: 'High Operating Costs',
      description: 'Inefficient routing and maintenance scheduling lead to wasted fuel and resources.',
      color: 'from-[#f97316] to-[#ea580c]',
    },
    {
      icon: Clock,
      title: 'Manual Data Management',
      description: 'Time-consuming processes for inspections, maintenance, and compliance reporting.',
      color: 'from-[#eab308] to-[#facc15]',
    },
    {
      icon: MapPin,
      title: 'No Predictive Analytics',
      description: 'Missing insights into vehicle performance trends and maintenance needs.',
      color: 'from-[#ec4899] to-[#f43f5e]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden bg-[#fae7f2]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 -left-1/4 w-96 h-96 bg-[#ef4444] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.span variants={itemVariants} className="inline-block gradient-text text-sm font-semibold tracking-wider mb-4">
            FLEET CHALLENGES
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-[#707070] mb-6">
            Common Fleet Management Challenges
          </motion.h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {problems.map((problem, idx) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass p-8 rounded-xl card-hover border-l-4 border-[#ec4899]"
              >
                <Icon className="w-10 h-10 text-[#ec4899] mb-4" />
                <h3 className="text-xl font-bold text-black mb-3">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
