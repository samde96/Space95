
'use client';

import { motion } from 'framer-motion';

export function ContactForm() {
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
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-[#ec4899] opacity-10 blur-3xl mix-blend-multiply" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-[#06b6d4] opacity-10 blur-3xl mix-blend-multiply" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <motion.span
            variants={itemVariants}
            className="gradient-text mb-4 inline-block text-sm font-semibold tracking-wider"
          >
            GET IN TOUCH
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="mb-4 text-4xl font-bold text-black md:text-5xl"
          >
            Ready to Transform Your Fleet?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-lg text-black"
          >
            Let's discuss how our platform can help optimize your operations.
          </motion.p>
        </motion.div>

        <motion.form
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          action="https://formsubmit.co/andy@seychelles.sc"
          method="POST"
          className="glass rounded-xl p-8"
        >
          {/* FormSubmit settings */}
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_subject" value="New Fleet Inquiry" />
          <input type="hidden" name="_template" value="table" />

          <div className="mb-6 grid gap-6 md:grid-cols-2">
            <motion.div variants={itemVariants}>
              <label className="mb-2 block font-semibold text-black">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border border-border bg-[#ede9f4] px-4 py-3 text-black placeholder-[#c9bedd] focus:outline-none focus:ring-2 focus:ring-[#ec4899]"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="mb-2 block font-semibold text-black">
                Email
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="w-full rounded-lg border border-border bg-[#ede9f4] px-4 py-3 text-black placeholder-[#c9bedd] focus:outline-none focus:ring-2 focus:ring-[#ec4899]"
              />
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="mb-6">
            <label className="mb-2 block font-semibold text-black">
              Company
            </label>

            <input
              type="text"
              name="company"
              required
              placeholder="Your company"
              className="w-full rounded-lg border border-border bg-[#ede9f4] px-4 py-3 text-black placeholder-[#c9bedd] focus:outline-none focus:ring-2 focus:ring-[#ec4899]"
            />
          </motion.div>

          <motion.div variants={itemVariants} className="mb-6">
            <label className="mb-2 block font-semibold text-black">
              Message
            </label>

            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell us about your fleet management needs..."
              className="w-full resize-none rounded-lg border border-border bg-[#ede9f4] px-4 py-3 text-black placeholder-[#c9bedd] focus:outline-none focus:ring-2 focus:ring-[#ec4899]"
            />
          </motion.div>

          <motion.button
            variants={itemVariants}
            type="submit"
            className="gradient-primary w-full rounded-lg px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:shadow-2xl hover:shadow-[#ec4899]/50"
          >
            Send Inquiry
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}

