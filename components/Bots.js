"use client";
// Original characters drawn for this section.
import { motion } from "framer-motion";

const loop = (duration, extra = {}) => ({ duration, repeat: Infinity, ease: "easeInOut", ...extra });
const INK = "#140f26";
const GLOW = "#7ff5e1";

function Robot({ color, children, face }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* body */}
      <rect x="66" y="120" width="68" height="52" rx="18" fill={color} />
      <rect x="76" y="168" width="16" height="16" rx="6" fill={color} />
      <rect x="108" y="168" width="16" height="16" rx="6" fill={color} />
      {/* head */}
      <motion.g animate={{ rotate: [-3, 3, -3] }} transition={loop(3.5)}>
        <path d="M100 52V36" stroke={color} strokeWidth="6" />
        <circle cx="100" cy="32" r="8" fill={GLOW} />
        <rect x="50" y="50" width="100" height="72" rx="24" fill={color} />
        <rect x="61" y="62" width="78" height="48" rx="14" fill={INK} />
        {face ?? (
          <>
            <motion.g animate={{ scaleY: [1, 1, 0.1, 1] }} transition={loop(4, { times: [0, 0.9, 0.95, 1] })}>
              <rect x="76" y="74" width="10" height="16" rx="5" fill={GLOW} />
              <rect x="114" y="74" width="10" height="16" rx="5" fill={GLOW} />
            </motion.g>
            <path d="M89 96q11 8 22 0" stroke={GLOW} strokeWidth="4" fill="none" strokeLinecap="round" />
          </>
        )}
      </motion.g>
      {children}
    </svg>
  );
}

export function Photographer() {
  return (
    <Robot color="#ffb457">
      <motion.g animate={{ y: [0, -10, 0] }} transition={loop(3)}>
        <rect x="68" y="128" width="64" height="40" rx="8" fill="#e9e6f5" />
        <rect x="78" y="120" width="20" height="10" rx="3" fill="#e9e6f5" />
        <circle cx="100" cy="148" r="14" fill={INK} />
        <circle cx="100" cy="148" r="7" fill="#4aa8ff" />
        <motion.circle cx="122" cy="136" r="6" fill="#fff"
          animate={{ scale: [1, 1, 5, 1], opacity: [0.6, 0.6, 1, 0.6] }}
          transition={loop(3, { times: [0, 0.85, 0.9, 1] })} />
      </motion.g>
    </Robot>
  );
}

export function Developer() {
  return (
    <Robot color="#4fc3f7">
      {[58, 142].map((x, i) => (
        <motion.circle key={x} cx={x} cy="158" r="10" fill="#4fc3f7"
          animate={{ y: [0, -8, 0] }} transition={loop(0.35, { delay: i * 0.17 })} />
      ))}
      <rect x="62" y="134" width="76" height="44" rx="6" fill="#e9e6f5" />
      <text x="100" y="163" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{"</>"}</text>
    </Robot>
  );
}

export function Designer() {
  return (
    <Robot color="#f472b6">
      <ellipse cx="66" cy="152" rx="28" ry="21" fill="#f3e9d7" />
      {[["#ee4a3e", 52, 146], ["#4aa8ff", 68, 141], ["#ffb457", 58, 161]].map(([c, x, y]) => (
        <circle key={c} cx={x} cy={y} r="6" fill={c} />
      ))}
      <motion.g animate={{ rotate: [-18, 18, -18] }} transition={loop(1.6)}>
        <path d="M134 164L164 118" stroke="#e9e6f5" strokeWidth="7" strokeLinecap="round" />
        <circle cx="167" cy="113" r="9" fill="#ee4a3e" />
      </motion.g>
    </Robot>
  );
}

export function Marketer() {
  return (
    <Robot color="#8ee07a">
      <motion.g animate={{ rotate: [0, -10, 0] }} transition={loop(1.4)}>
        <path d="M118 142l42-22v52l-42-18z" fill="#e9e6f5" />
        <rect x="106" y="140" width="16" height="16" rx="4" fill="#ee4a3e" />
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${170 + i * 10} ${130 - i * 5}q10 16 0 ${32 + i * 10}`}
          stroke={GLOW} strokeWidth="4" fill="none" strokeLinecap="round"
          animate={{ opacity: [0, 1, 0] }} transition={loop(1.4, { delay: i * 0.2 })} />
      ))}
    </Robot>
  );
}

export function StressedOwner() {
  const face = (
    <g stroke="#ff8a7a" strokeWidth="4" fill="none" strokeLinecap="round">
      <path d="M72 76l16 6M128 76l-16 6" />
      <circle cx="80" cy="87" r="3" />
      <circle cx="120" cy="87" r="3" />
      <path d="M82 101q6-7 12 0t12 0t12 0" />
    </g>
  );
  return (
    <motion.div className="h-full w-full" animate={{ x: [0, -4, 4, -3, 3, 0, 0] }}
      transition={loop(3, { times: [0, 0.08, 0.16, 0.24, 0.32, 0.4, 1] })}>
      <Robot color="#c9c4dc" face={face}>
        {/* hands clutching head */}
        <motion.g animate={{ y: [0, 5, 0] }} transition={loop(1.2)}>
          <circle cx="46" cy="90" r="13" fill="#c9c4dc" />
          <circle cx="154" cy="90" r="13" fill="#c9c4dc" />
        </motion.g>
        <motion.path d="M158 45q10 15 0 20q-10-5 0-20z" fill="#4aa8ff"
          animate={{ y: [0, 25], opacity: [1, 0] }} transition={loop(1.8)} />
        {[[30, 45], [172, 115], [28, 135]].map(([x, y], i) => (
          <motion.text key={x} x={x} y={y} fontSize="30" fontWeight="800" fill="#fff"
            animate={{ y: [0, -14, 0], opacity: [0.2, 1, 0.2] }} transition={loop(2.2, { delay: i * 0.6 })}>?</motion.text>
        ))}
      </Robot>
    </motion.div>
  );
}