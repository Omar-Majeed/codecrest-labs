"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function TrustSection() {
const stats = [
  {
    value: 10,
    suffix: "+",
    title: "Years of Experience",
    desc: "Building smart solutions since day one",
  },
  {
    value: 8000,
    suffix: "+",
    title: "Projects Completed",
    desc: "Successfully delivered across industries",
  },
  {
    value: 5000,
    suffix: "+",
    title: "Satisfied Clients",
    desc: "Businesses that trust our expertise",
  },
  {
    value: 30,
    suffix: "%",
    title: "Annual Growth Rate",
    desc: "Consistent performance every year",
  },
];

  return (
    <section className="relative w-full pb-20 px-6 bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-[2.375rem] text-center text-white font-bold leading-tight">
          Why Businesses Trust Us
        </h2>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: false, amount: 0.3 }}
              className={`px-6 py-8 text-center ${
                index !== stats.length - 1 ? "lg:border-r border-white/10" : ""
              }`}
            >
              <h3 className="text-4xl md:text-5xl font-bold text-blue-500">
                <CountUp
                  start={0}
                  end={item.value}
                  duration={2.5}
                  delay={0.2 * index}
                  enableScrollSpy
                  scrollSpyOnce={false}
                />
                {item.suffix}
              </h3>

              <h4 className="text-lg text-white mt-3 font-medium">
                {item.title}
              </h4>

              <p className="text-sm text-slate-400 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
