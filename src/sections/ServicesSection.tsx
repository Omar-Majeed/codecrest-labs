"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      title: "Website Development",
      desc: "We build fast, scalable, and responsive web applications tailored for business growth.",
      img: "/website.webp",
    },
    {
      title: "Digital Marketing",
      desc: "SEO, PPC, and content strategies to boost visibility, traffic, and conversions.",
      img: "/marketing.webp",
    },
    {
      title: "Mobile App Development",
      desc: "High-performance iOS and Android apps with clean UI and scalable architecture.",
      img: "/app-development.webp",
    },
    {
      title: "UI/UX Design",
      desc: "We design intuitive user experiences that drive engagement and conversions.",
      img: "/ui-ux-design.webp",
    },
  ];

  return (
    <section className="relative w-full py-24 px-6 bg-slate-950 overflow-hidden">

      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl lg:text-[2.375rem] text-center text-white font-bold">
          Our Services
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: false }}
              className="group bg-white/[0.03] border border-white/10 hover:border-blue-500/40 hover:bg-white/[0.06] transition-all duration-300 rounded-xl px-6 md:px-10 py-12 text-center"
            >

              {/* Image */}
              <div className="flex justify-center">
                <Image
                  src={service.img}
                  alt={service.title}
                  width={160}
                  height={160}
                  className="object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="pt-8">
                <h3 className="text-2xl md:text-3xl text-white font-semibold">
                  {service.title}
                </h3>

                <p className="text-slate-400 mt-3 leading-relaxed">
                  {service.desc}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

        {/* Button */}
        <div className="pt-16 flex justify-center">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-3 rounded-md transition">
            View All Services
          </button>
        </div>

      </div>
    </section>
  );
}