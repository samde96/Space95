'use client';

import { motion } from 'framer-motion';
import {
  Map,
  BarChart3,
  Wrench,
  Users,
  Zap,
  Lock,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FeaturesSection() {
  const features = [
    {
      icon: Map,
      title: 'Real-Time GPS Tracking',
      description: 'Track all vehicles in real-time with live location updates, route optimization, and geofencing capabilities.',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards with vehicle performance metrics, fuel consumption, and operational insights.',
    },
    {
      icon: Wrench,
      title: 'Maintenance Management',
      description: 'Automated maintenance scheduling, service history tracking, and predictive maintenance alerts.',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Multi-user access with role-based permissions, driver performance tracking, and real-time communication.',
    },
    {
      icon: Zap,
      title: 'API Integration',
      description: 'Seamless integrations with your existing systems through robust REST APIs and webhooks.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level encryption, compliance certifications, and comprehensive audit trails for peace of mind.',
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
    <section className="relative py-24 overflow-hidden bg-white" id="features">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#06b6d4] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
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
            CORE CAPABILITIES
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-black mb-6">
            Powerful Features Built for Results
          </motion.h2>
          <motion.p variants={itemVariants} className="text-[#8d8d8d] text-lg max-w-2xl mx-auto">
            Everything you need to manage your fleet efficiently and effectively
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="glass p-8 rounded-xl card-hover group"
              >
                <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#9a3572] mb-3">{feature.title}</h3>
                <p className="text-[#8d8d8d]">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Button
            className="gradient-primary text-white rounded-full px-8 py-6 h-auto text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            onClick={() => window.open('/Brochure.pdf', '_blank')}
          >
            <FileText className="mr-2 h-6 w-6" />
            Download Product Brochure
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
