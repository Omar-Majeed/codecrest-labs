"use client";

import CountUp from "react-countup";

export default function Home() {
  return (
    <main className="relative pt-40 md:pt-48 min-h-screen flex flex-col items-center justify-center px-6">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      {/* Glow */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[150px] -z-10"></div>

      <div className="max-w-4xl text-center">

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
          Engineering
          <span className="text-blue-500"> Digital Excellence</span>
        </h1>

        <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          We design and build scalable web and mobile applications,
          architect modern systems, and help businesses grow through
          innovative technology solutions.
        </p>

        <div className="flex justify-center gap-6 flex-wrap mb-16">

          <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-md font-medium transition">
            Start a Project
          </button>

          <button className="border border-slate-600 hover:border-blue-500 text-white px-8 py-3 rounded-md font-medium transition">
            View Portfolio
          </button>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
              <CountUp end={98} duration={2} />%
            </h2>
            <p className="text-slate-300 text-lg mt-2">Client Satisfaction</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
              <CountUp end={100} duration={2} />+
            </h2>
            <p className="text-slate-300 text-lg mt-2">Satisfied Clients</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
              <CountUp end={25} duration={2} />+
            </h2>
            <p className="text-slate-300 text-lg mt-2">Experts</p>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-6 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-300">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
              <CountUp end={20} duration={2} />+
            </h2>
            <p className="text-slate-300 text-lg mt-2">Businesses Served</p>
          </div>

        </div>

      </div>

    </main>
  );
}