"use client";
import Image from "next/image";
// import { Figtree } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";
import { Photographer, Developer, Designer, Marketer, StressedOwner } from "@/components/Bots";
import GradientCursiveText from "../GradientCursiveText";

// const figtree = Figtree({ subsets: ["latin"] });

// const team = [
//   { label: "Photographer", Bot: Photographer, x: 17, y: 16 },
//   { label: "Web developer", Bot: Developer, x: 83, y: 16 },
//   { label: "Brand designer", Bot: Designer, x: 17, y: 82 },
//   { label: "Marketer", Bot: Marketer, x: 83, y: 82 },
// ];
const team = [
  { label: "Photographer", Bot: Photographer, x: 15, y: 17 },
  { label: "Web developer", Bot: Developer, x: 85, y: 17 },
  { label: "Brand designer", Bot: Designer, x: 15, y: 76 },
  { label: "Marketer", Bot: Marketer, x: 85, y: 76 },
];

export default function OutsourceSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className={` bg-black px-6 py-16 text-white lg:px-16`}>
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            {/* <h2 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl"> */}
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

          {/* <div className="relative mx-auto aspect-square w-full max-w-[640px]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {team.map(({ label, x, y }) => (
                <g key={label}>
                  <line x1="50" y1="49" x2={x} y2={y} stroke="#ee4a3e" strokeWidth="0.5" />
                  <motion.circle r="1" fill="#fff"
                    animate={{ cx: [x, 50], cy: [y, 49], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
                </g>
              ))}
            </svg>

            {team.map(({ label, Bot, x, y }, i) => (
              <div key={label} className="absolute w-[20%] -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}>
                <motion.div role="img" aria-label={label} whileHover={{ scale: 1.08 }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ y: { duration: 4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" } }}>
                  <div className="relative aspect-square overflow-hidden rounded-full">
                    <Image src="/bubble.png" alt="" width={600} height={600}
                      className="absolute left-[-7.8%] top-[-6.9%] h-auto w-[115.8%] max-w-none" />
                    <div className="absolute inset-[17%]"><Bot /></div>
                  </div>
                  <p className="mt-2 text-center text-sm font-semibold md:text-base">{label}</p>
                </motion.div>
              </div>
            ))}

            <div role="img" aria-label="A frustrated, exhausted business owner"
              className="absolute left-1/2 top-[49%] aspect-square w-[32%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#42087b] p-[3%] shadow-[0_0_60px_#42087b]">
              <StressedOwner />
            </div>
          </div> */}
          <div className="relative mx-auto aspect-square w-full max-w-[500px] sm:aspect-[3/2]">
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
    {team.map(({ label, x, y }) => (
      <g key={label}>
        <line x1="50" y1="47" x2={x} y2={y} stroke="#ee4a3e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.ellipse rx="0.8" ry="1.2" fill="#fff"
          animate={{ cx: [x, 50], cy: [y, 47], opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
      </g>
    ))}
  </svg>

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
    className="absolute left-1/2 top-[47%] aspect-square w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#42087b] p-[3%] shadow-[0_0_40px_#42087b]">
    <StressedOwner />
  </div>
</div>
        </div>
      </section>
    </MotionConfig>
  );
}