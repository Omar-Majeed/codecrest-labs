// "use client";

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";

// export default function TransformSection() {
//   const sectionRef = useRef<HTMLDivElement | null>(null);
//   const [visible, setVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setVisible(entry.isIntersecting);
//       },
//       {
//         threshold: 0.3,
//       },
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) observer.unobserve(sectionRef.current);
//     };
//   }, []);

//   return (
//     <section ref={sectionRef} className="w-full py-24 px-6 bg-slate-950">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//         {/* LEFT CONTENT */}

//         <div
//           className={`space-y-8 transition-all duration-1500 ${
//             visible ? "translate-x-0 opacity-100" : "-translate-x-32 opacity-0"
//           }`}
//         >
//           <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
//             Transform Your Business
//             <span className="text-blue-500"> With Modern Development</span>
//           </h2>

//           <p className="text-slate-300 text-lg leading-relaxed">
//             CodeCrest Labs is a trusted development partner helping businesses
//             build scalable applications, powerful platforms, and high-performing
//             digital products.
//           </p>

//           {/* Feature Cards */}

//           <div className="space-y-4">
//             {/* CARD 1 */}
//             <div
//               style={{ transitionDelay: "200ms" }}
//               className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-1500ms ${
//                 visible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-10 opacity-0"
//               }`}
//             >
//               <div className="text-blue-500 text-3xl">⚙️</div>
//               <p className="text-slate-300">
//                 We specialize in building modern web applications that scale
//                 with your business.
//               </p>
//             </div>

//             {/* CARD 2 */}
//             <div
//               style={{ transitionDelay: "500ms" }}
//               className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-1500ms ${
//                 visible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-10 opacity-0"
//               }`}
//             >
//               <div className="text-blue-500 text-3xl">💻</div>
//               <p className="text-slate-300">
//                 Our team designs powerful platforms and enterprise-grade system
//                 architectures.
//               </p>
//             </div>

//             {/* CARD 3 */}
//             <div
//               style={{ transitionDelay: "800ms" }}
//               className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-1500ms ${
//                 visible
//                   ? "translate-y-0 opacity-100"
//                   : "translate-y-10 opacity-0"
//               }`}
//             >
//               <div className="text-blue-500 text-3xl">🚀</div>
//               <p className="text-slate-300">
//                 We help startups and businesses launch faster with scalable
//                 technology solutions.
//               </p>
//             </div>
//           </div>

//           <div className="pt-4">
//             <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-md transition">
//               Contact Us
//             </button>
//           </div>
//         </div>

//         {/* RIGHT IMAGE */}

//         <div
//           className={`transition-all duration-1500 ${
//             visible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0"
//           }`}
//         >
//           <Image
//             src="/website.webp"
//             alt="Web Development"
//             width={600}
//             height={500}
//             className="rounded-xl shadow-2xl"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function TransformSection() {

  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  const [sectionVisible, setSectionVisible] = useState(false);
  const [card1Visible, setCard1Visible] = useState(false);
  const [card2Visible, setCard2Visible] = useState(false);
  const [card3Visible, setCard3Visible] = useState(false);

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => setSectionVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();

  }, []);

  useEffect(() => {

    const createObserver = (ref, setter) => {
      const obs = new IntersectionObserver(
        ([entry]) => setter(entry.isIntersecting),
        { threshold: 0.4 }
      );

      if (ref.current) obs.observe(ref.current);

      return obs;
    };

    const obs1 = createObserver(card1Ref, setCard1Visible);
    const obs2 = createObserver(card2Ref, setCard2Visible);
    const obs3 = createObserver(card3Ref, setCard3Visible);

    return () => {
      obs1.disconnect();
      obs2.disconnect();
      obs3.disconnect();
    };

  }, []);

  return (
    <section ref={sectionRef} className="w-full py-24 px-6 bg-slate-950 overflow-x-hidden">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}

        <div
          className={`space-y-8 transition-all duration-[1500ms] ${
            sectionVisible ? "translate-x-0 opacity-100" : "-translate-x-32 opacity-0"
          }`}
        >

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Transform Your Business
            <span className="text-blue-500"> With Modern Development</span>
          </h2>

          <p className="text-slate-300 text-lg leading-relaxed">
            CodeCrest Labs is a trusted development partner helping
            businesses build scalable applications, powerful platforms,
            and high-performing digital products.
          </p>

          {/* CARDS */}

          <div className="space-y-4">

            {/* CARD 1 */}
            <div
              ref={card1Ref}
              className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-[1800ms] ${
                card1Visible ? "translate-x-0 opacity-100" : "-translate-x-24 opacity-0"
              }`}
            >
              <div className="text-blue-500 text-3xl">⚙️</div>
              <p className="text-slate-300">
                We specialize in building modern web applications
                that scale with your business.
              </p>
            </div>

            {/* CARD 2 */}
            <div
              ref={card2Ref}
              className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-[1800ms] ${
                card2Visible ? "translate-x-0 opacity-100" : "-translate-x-24 opacity-0"
              }`}
            >
              <div className="text-blue-500 text-3xl">💻</div>
              <p className="text-slate-300">
                Our team designs powerful platforms and
                enterprise-grade system architectures.
              </p>
            </div>

            {/* CARD 3 */}
            <div
              ref={card3Ref}
              className={`flex items-center gap-6 border border-white/10 rounded-lg p-4 hover:border-blue-500/40 transition-all duration-[1800ms] ${
                card3Visible ? "translate-x-0 opacity-100" : "-translate-x-24 opacity-0"
              }`}
            >
              <div className="text-blue-500 text-3xl">🚀</div>
              <p className="text-slate-300">
                We help startups and businesses launch faster
                with scalable technology solutions.
              </p>
            </div>

          </div>

          <div className="pt-4">
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-md transition">
              Contact Us
            </button>
          </div>

        </div>

        {/* RIGHT IMAGE */}

        <div
          className={`flex justify-center items-center transition-all duration-[1500ms] ${
            sectionVisible ? "translate-x-0 opacity-100" : "translate-x-32 opacity-0"
          }`}
        >
          <Image
            src="/website.webp"
            alt="Web Development"
            width={600}
            height={500}
            className="w-[420px] lg:w-[450px] rounded-xl shadow-2xl"
          />
        </div>

      </div>

    </section>
  );
}