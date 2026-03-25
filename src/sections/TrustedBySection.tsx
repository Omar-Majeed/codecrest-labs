"use client";

export default function TrustedBySection() {
  const logos = [
    "/logo_google.svg",
    "/logo_trello.svg",
    "/logo_monday.svg",
    "/logo_nation.svg",
    "/logo_slack.svg",
  ];

  return (
    <section className="w-full pt-4 pb-20 bg-slate-950 overflow-hidden">
      <p className="text-center text-lg md:text-xl text-slate-300 mb-10 font-semibold">
        Trusted By Industry Leaders
      </p>

      <div className="relative w-full overflow-hidden bg-[rgba(255,255,255,0.05)] py-12">
        <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-slate-950 to-transparent z-10"></div>

        <div className="flex w-max animate-scroll gap-16 items-center">
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={i}
              src={logo}
              alt="client logo"
              className="h-12 w-auto opacity-70 hover:opacity-100 transition duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
