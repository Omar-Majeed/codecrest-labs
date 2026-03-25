"use client";

import { motion } from "framer-motion";

export default function SeoPartnerSection() {
  return (
    <section className="relative w-full py-24 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] -z-10"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5 }}
          viewport={{ once: false }}
          className="w-full md:w-1/2 flex justify-center"
        >
          <img
            src="/seo.webp"
            alt="SEO Illustration"
            className="w-full max-w-[420px]"
          />
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[38px] leading-tight font-semibold text-white drop-shadow-md">
            Your Partner for 
            <span className="text-blue-500"> SEO-Optimized </span>
            Website Building
          </h2>

          <p className="text-gray-300 mt-4 text-lg">
            CodeCrest Labs stands out as a trusted web development company
            dedicated to developing SEO-Optimized websites.
          </p>

          {/* FEATURES */}

          <div className="mt-6 space-y-4">

            <Feature text="We help businesses achieve their objectives and engage with their target audiences." />

            <Feature text="Collaborate with us to improve your online presence and unlock new business opportunities." />

            <Feature text="Our comprehensive services cover all aspects of website development to meet your company’s needs." />

          </div>

          {/* BUTTON */}

          <div className="mt-8">
            <button className="px-8 py-3 rounded-md bg-blue-600 hover:bg-blue-700 transition">
              Contact Us
            </button>
          </div>

        </motion.div>
      </div>

    </section>
  );
}


function Feature({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9 }}
      viewport={{ once: false }}
      className="flex items-center gap-5 border border-white/20 rounded-lg px-5 py-4 backdrop-blur-sm"
    >
      <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10">
        ✓
      </div>

      <p className="text-gray-300 text-sm md:text-base">{text}</p>
    </motion.div>
  );
}