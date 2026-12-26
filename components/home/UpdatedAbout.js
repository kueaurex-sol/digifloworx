// "use client";
// import Image from "next/image";
// import { motion, MotionConfig } from "framer-motion";
// import { Photographer, Developer, Designer, Marketer, StressedOwner } from "@/components/Bots";
// import GradientCursiveText from "../GradientCursiveText";


// const team = [
//   { label: "Photographer", Bot: Photographer, x: 15, y: 17 },
//   { label: "Web developer", Bot: Developer, x: 85, y: 17 },
//   { label: "Brand designer", Bot: Designer, x: 15, y: 76 },
//   { label: "Marketer", Bot: Marketer, x: 85, y: 76 },
// ];

// export default function OutsourceSection() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section id="about" className={` bg-black px-6 py-16 text-white lg:px-16`}>
//         <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
//           <div>
//             <h2 className="font-black lg:text-5xl md:text-3xl text-xl">
//               Outsourcing Should Buy You Peace <GradientCursiveText> Not a Second Job.</GradientCursiveText>
//             </h2>
//             <p className="mt-6 lg:text-sm md:text-sm text-xs leading-relaxed">
//               Most businesses hire a photographer in one corner, a web developer in another, and a
//               marketing agency somewhere else—only to realize they’ve accidentally become the
//               middleman. You end up chasing timelines, translating briefs between teams that never
//               speak, and managing four separate invoices just to launch one campaign.
//             </p>
//             <p className="mt-6 lg:text-sm md:text-sm text-xs leading-relaxed">
//               We built Digifloworx to break that cycle. From cinema-grade visual production and brand
//               identity to high-converting websites and performance marketing, everything moves under
//               one roof—so you step out of the operational crossfire and back into leading your business.
//             </p>
//           </div>

//           <div className="relative mx-auto aspect-square w-full max-w-[500px] sm:aspect-[3/2]">
//   <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
//     {team.map(({ label, x, y }) => (
//       <g key={label}>
//         <line x1="50" y1="47" x2={x} y2={y} stroke="#ee4a3e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
//         <motion.ellipse rx="0.8" ry="1.2" fill="#fff"
//           animate={{ cx: [x, 50], cy: [y, 47], opacity: [0, 1, 0] }}
//           transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
//       </g>
//     ))}
//   </svg>

//   {team.map(({ label, Bot, x, y }, i) => (
//     <div key={label} className="absolute w-[22%] -translate-x-1/2 -translate-y-1/2 sm:w-[18%]"
//       style={{ left: `${x}%`, top: `${y}%` }}>
//       <motion.div role="img" aria-label={label} className="relative" whileHover={{ scale: 1.08 }}
//         animate={{ y: [0, -6, 0] }}
//         transition={{ y: { duration: 4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" } }}>
//         <div className="relative aspect-square overflow-hidden rounded-full">
//           <Image src="/bubble.png" alt="" width={600} height={600}
//             className="absolute left-[-7.8%] top-[-6.9%] h-auto w-[115.8%] max-w-none" />
//           <div className="absolute inset-[17%]"><Bot /></div>
//         </div>
//         <p className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-xs font-semibold md:text-sm">
//           {label}
//         </p>
//       </motion.div>
//     </div>
//   ))}

//   <div role="img" aria-label="A frustrated, exhausted business owner"
//     className="absolute left-1/2 top-[47%] aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#42087b] p-[3%] shadow-[0_0_40px_#42087b]">
//     <StressedOwner />
//   </div>
// </div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }

"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, MotionConfig, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { Photographer, Developer, Designer, Marketer, StressedOwner } from "@/components/Bots";
import GradientCursiveText from "../GradientCursiveText";

const team = [
  { label: "Photographer", Bot: Photographer, x: 15, y: 17 },
  { label: "Web developer", Bot: Developer, x: 85, y: 17 },
  { label: "Brand designer", Bot: Designer, x: 15, y: 76 },
  { label: "Marketer", Bot: Marketer, x: 85, y: 76 },
];

const HUB = { x: 50, y: 47 };

// wide faint strokes underneath, thin bright core on top = glow
const GLOW = [
  { width: 16, color: "#4f46e5", opacity: 0.12 },
  { width: 7, color: "#4f46e5", opacity: 0.35 },
  { width: 2, color: "#a5b4fc", opacity: 1 },
];

// point on strand i, p = 0 at the teammate, 1 at the owner
function point({ x, y }, i, p, time) {
  const dx = HUB.x - x;
  const dy = HUB.y - y;
  const length = Math.hypot(dx, dy);
  // zero at both ends so the strand stays attached
  const wave =
    Math.sin(Math.PI * p) *
    (3 * Math.sin(p * 8 - time * 1.8 + i * 2) + 1.2 * Math.sin(p * 19 + time * 2.6 + i));
  return [x + dx * p - (dy / length) * wave, y + dy * p + (dx / length) * wave];
}

function strandPath(member, i, time) {
  return Array.from({ length: 49 }, (_, k) => {
    const [x, y] = point(member, i, k / 48, time);
    return `${k ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(" ");
}

function Strands() {
  const svg = useRef(null);
  const paths = useRef([]);
  const sparks = useRef([]);
  const inView = useInView(svg);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((now) => {
    if (reduceMotion || !inView) return;
    const time = now / 1000;
    team.forEach((member, i) => {
      const d = strandPath(member, i, time);
      paths.current[i]?.forEach((el) => el?.setAttribute("d", d));

      // a spark travels along the strand towards the owner
      const p = (time / 2 + i * 0.25) % 1;
      const [cx, cy] = point(member, i, p, time);
      const spark = sparks.current[i];
      spark?.setAttribute("cx", cx);
      spark?.setAttribute("cy", cy);
      spark?.setAttribute("opacity", Math.sin(Math.PI * p));
    });
  });

  return (
    <svg ref={svg} viewBox="0 0 100 100" preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      {team.map((member, i) => (
        <g key={member.label}>
          {GLOW.map((layer, j) => (
            <path key={j} ref={(el) => { (paths.current[i] ||= [])[j] = el; }}
              d={strandPath(member, i, 0)} fill="none" stroke={layer.color}
              strokeWidth={layer.width} strokeOpacity={layer.opacity}
              strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          ))}
          <ellipse ref={(el) => { sparks.current[i] = el; }} rx="0.8" ry="1.2" fill="#fff" opacity="0" />
        </g>
      ))}
    </svg>
  );
}

export default function OutsourceSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className="bg-black px-6 py-16 text-white lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <h2 className="font-black lg:text-5xl md:text-3xl text-xl">
              Outsourcing Should Buy You Peace <GradientCursiveText> Not a Second Job.</GradientCursiveText>
            </h2>
            <p className="mt-6 lg:text-sm md:text-sm text-xs leading-relaxed">
              Most businesses hire a photographer in one corner, a web developer in another, and a
              marketing agency somewhere else—only to realize they’ve accidentally become the
              middleman. You end up chasing timelines, translating briefs between teams that never
              speak, and managing four separate invoices just to launch one campaign.
            </p>
            <p className="mt-6 lg:text-sm md:text-sm text-xs leading-relaxed">
              We built Digifloworx to break that cycle. From cinema-grade visual production and brand
              identity to high-converting websites and performance marketing, everything moves under
              one roof—so you step out of the operational crossfire and back into leading your business.
            </p>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[500px] sm:aspect-[3/2]">
            <Strands />

            {team.map(({ label, Bot, x, y }, i) => (
              <div key={label} className="absolute w-[22%] -translate-x-1/2 -translate-y-1/2 sm:w-[18%]"
                style={{ left: `${x}%`, top: `${y}%` }}>
                <motion.div role="img" aria-label={label} className="relative" whileHover={{ scale: 1.08 }}
                  animate={{ y: [0, -6, 0] }}
                  transition={{ y: { duration: 4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" } }}>
                  <div className="relative aspect-square overflow-hidden rounded-full">
                    <Image src="/bubble.png" alt="" width={600} height={600}
                      className="absolute left-[-7.8%] top-[-6.9%] h-auto w-[115.8%] max-w-none" />
                    <div className="absolute inset-[17%]"><Bot /></div>
                  </div>
                  <p className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-xs font-semibold md:text-sm">
                    {label}
                  </p>
                </motion.div>
              </div>
            ))}

            <div role="img" aria-label="A frustrated, exhausted business owner"
              className="absolute left-1/2 top-[47%] aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#312e81] p-[3%] shadow-[0_0_40px_#4f46e5]">
              <StressedOwner />
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}