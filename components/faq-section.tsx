'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How does real-time tracking work?',
      answer: 'Our GPS tracking system updates vehicle locations in real-time through cellular and satellite networks. Vehicles are equipped with specialized hardware that communicates location data to our secure servers, allowing you to monitor your entire fleet on a live map.',
    },
    {
      question: 'Can I integrate with my existing systems?',
      answer: 'Yes! We provide comprehensive APIs and support integrations with most popular fleet and business management software. Our technical team can help ensure seamless integration with your existing infrastructure.',
    },
    {
      question: 'What kind of support do you offer?',
      answer: 'We offer 24/7 customer support through phone, email, and live chat. Our premium plans include dedicated account managers and priority support to ensure minimal downtime.',
    },
    {
      question: 'How secure is my data?',
      answer: 'Your data is protected with military-grade encryption, regular security audits, and compliance with international standards including ISO 27001 and SOC 2. We also maintain redundant backups across multiple secure data centers.',
    },
    {
      question: 'Can I access reports and analytics?',
      answer: 'Absolutely! Our advanced analytics dashboard provides detailed reports on fuel consumption, vehicle maintenance, driver behavior, route efficiency, and more. Reports can be customized and automated for regular delivery.',
    },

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden bg-[#fae7f2]" id="faq">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#6366f1] rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block gradient-text text-sm font-semibold tracking-wider mb-4">
            COMMON QUESTIONS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#8d8d8d] text-lg">
            Find answers to common questions about our platform and services
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-4"
        >
          {faqs.map((faq, idx) => (
            <motion.div key={idx} variants={itemVariants} className="glass rounded-lg overflow-hidden">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-black/5 transition-colors duration-200"
              >
                <span className="text-lg font-semibold text-black text-left">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIdx === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-[#ec4899] flex-shrink-0" />
                </motion.div>
              </button>
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{
                  height: openIdx === idx ? 'auto' : 0,
                  opacity: openIdx === idx ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-6 pb-4 text-muted-foreground border-t border-border">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
