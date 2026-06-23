'use client';

import { motion } from 'framer-motion';
import { Shield, TrendingUp, Zap, BarChart3 } from 'lucide-react';

export function TrustSection() {
  const stats = [
    {
      icon: BarChart3,
      value: '500+',
      label: 'Active Organizations',
    },
    {
      icon: TrendingUp,
      value: '50K+',
      label: 'Vehicles Managed',
    },
    {
      icon: Zap,
      value: '99.9%',
      label: 'Uptime SLA',
    },
    {
      icon: Shield,
      value: '24/7',
      label: 'Support Available',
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#06b6d4] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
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
            TRUSTED BY INDUSTRY LEADERS
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose Our Platform
          </motion.h2>
          <motion.p variants={itemVariants} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Proven by thousands of organizations managing complex fleet operations
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass p-8 rounded-xl text-center card-hover"
              >
                <Icon className="w-12 h-12 text-[#ec4899] mx-auto mb-4" />
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
