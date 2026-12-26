// "use client";
// import { useRef } from "react";
// import { motion, useAnimationFrame, useReducedMotion } from "framer-motion";
// import { FaInstagram, FaLinkedin, FaWhatsapp, FaCamera, FaFilm, FaLayerGroup } from "react-icons/fa";
// import GradientCursiveText from "../GradientCursiveText";

// const icons = [
//   { Icon: FaInstagram, label: "Instagram" },
//   { Icon: FaFilm, label: "Video editing" },
//   { Icon: FaCamera, label: "Photography" },
//   { Icon: FaLayerGroup, label: "Design" },
//   { Icon: FaWhatsapp, label: "WhatsApp" },
//   { Icon: FaLinkedin, label: "LinkedIn" },
 // ];

// const points = [
//   ["01. Zero Middleman Burnout", "Stop acting as the bridge between separate freelancers and agencies. You get one unified team, one clear roadmap, and one point of accountability from day one."],
//   ["02. Production-First Firepower", "Great marketing fails without great visuals. Our in-house photography, drone, and video production team captures raw, authority-building assets designed specifically for your web and ad funnels."],
//   ["03. Built to Connect, Not Just Exist", "Because our shooters, designers, developers, and marketers sit at the same table, your brand identity flows seamlessly into your website—and your website is engineered for the traffic we send to it."],
// ];

// // ring shape, in SVG units
// const W = 624, H = 640, A = 312, B = 215, TILT = -52, OFFSET = 31;
// const SECONDS_PER_TURN = 24;

// // position of icon i on the orbit after `turn` radians
// function place(i, turn) {
//   const t = (i / icons.length) * Math.PI * 2 + turn;
//   const r = (TILT * Math.PI) / 180;
//   const x = A * Math.cos(t) * Math.cos(r) - B * Math.sin(t) * Math.sin(r);
//   const y = A * Math.cos(t) * Math.sin(r) + B * Math.sin(t) * Math.cos(r);
//   const depth = (Math.sin(t) + 1) / 2; // 0 = back, 1 = front
//   return {
//     left: `${(50 + (x / W) * 100).toFixed(3)}%`,
//     top: `${(50 + (y / H) * 100).toFixed(3)}%`,
//     transform: `translate(-50%, -50%) scale(${(0.8 + depth * 0.35).toFixed(3)})`,
//     opacity: (0.55 + depth * 0.45).toFixed(3),
//   };
// }

// export default function WhyUsSection() {
//   const refs = useRef([]);
//   const turn = useRef(0);
//   const reduceMotion = useReducedMotion();

//   useAnimationFrame((_, delta) => {
//     if (reduceMotion) return;
//     turn.current += (delta / 1000) * ((Math.PI * 2) / SECONDS_PER_TURN);
//     refs.current.forEach((el, i) => el && Object.assign(el.style, place(i, turn.current)));
//   });

//   return (
//     <section className="overflow-hidden bg-black px-6 py-16 text-white lg:px-16">
//       <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
//         {/* orbit */}
//         <div className="relative mx-auto aspect-[624/640] w-[90%] max-w-[470px]">
//           <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
//             {[-OFFSET, OFFSET].map((o) => (
//               <ellipse key={o} cx={o} cy={o} rx={A} ry={B} transform={`rotate(${TILT} ${o} ${o})`}
//                 fill="none" stroke="#4b0b8c" strokeWidth="6"
//                 style={{ filter: "drop-shadow(0 0 10px #42087b)" }} />
//             ))}
//           </svg>

//           {icons.map(({ Icon, label }, i) => (
//             <div key={label} ref={(el) => { refs.current[i] = el; }} style={place(i, 0)}
//               role="img" aria-label={label}
//               className="absolute grid aspect-square w-[12%] place-items-center rounded-full bg-black text-[#FF0020]">
//               <Icon className="h-4/5 w-4/5" aria-hidden="true" />
//             </div>
//           ))}
//         </div>

//         {/* text */}
//         <div className="space-y-10">
//           {points.map(([title, body], i) => (
//             <motion.div key={title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }}>
//              <h3 className="text-xl font-bold md:text-2xl"><GradientCursiveText>{title} </GradientCursiveText> </h3>
//               <p className=" lg:text-md md:text-sm text-xs leading-relaxed">{body}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";
import { useCallback, useEffect, useRef } from "react";
import { motion, useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaWhatsapp, FaCamera, FaFilm, FaLayerGroup } from "react-icons/fa";
import GradientCursiveText from "../GradientCursiveText";

const icons = [
  { Icon: FaInstagram, label: "Instagram" },
  { Icon: FaFilm, label: "Video editing" },
  { Icon: FaCamera, label: "Photography" },
  { Icon: FaLayerGroup, label: "Design" },
  { Icon: FaWhatsapp, label: "WhatsApp" },
  { Icon: FaLinkedin, label: "LinkedIn" },
];

const points = [
  ["01. Zero Middleman Burnout", "Stop acting as the bridge between separate freelancers and agencies. You get one unified team, one clear roadmap, and one point of accountability from day one."],
  ["02. Production-First Firepower", "Great marketing fails without great visuals. Our in-house photography, drone, and video production team captures raw, authority-building assets designed specifically for your web and ad funnels."],
  ["03. Built to Connect, Not Just Exist", "Because our shooters, designers, developers, and marketers sit at the same table, your brand identity flows seamlessly into your website—and your website is engineered for the traffic we send to it."],
];

// ring shape, in SVG-like units
const W = 624, H = 640, A = 312, B = 215, TILT = -52;
const BLEED = 1.3; // canvas is bigger than the box so the glow isn't cut off
const SECONDS_PER_TURN = 24;

// Deterministic "random" so strands keep their shape between frames
const rand = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const STRANDS = Array.from({ length: 18 }, (_, i) => ({
  ring: 0, // one bundle, centred on the icon path
  spread: (rand(i + 1) - 0.5) * 34, // distance from the core of the ring
  amp: 4 + rand(i + 2) * 14,
  f1: 2 + Math.floor(rand(i + 3) * 4), // whole numbers so the loop closes
  f2: 7 + Math.floor(rand(i + 4) * 9),
  phase: rand(i + 5) * Math.PI * 2,
  speed: (0.25 + rand(i + 6) * 0.6) * (i % 3 ? 1 : -1),
  width: 0.7 + rand(i + 7) * 1.8,
}));

const BRANCHES = Array.from({ length: 34 }, (_, i) => ({
  strand: i % STRANDS.length,
  at: rand(i + 40) * Math.PI * 2,
  length: 0.25 + rand(i + 50) * 0.45,
  reach: (25 + rand(i + 60) * 55) * (rand(i + 70) > 0.3 ? 1 : -0.7),
}));

// point on a strand at angle t, pushed `extra` units away from the ring
function point(s, t, time, extra = 0) {
  const d =
    s.spread +
    s.amp * Math.sin(s.f1 * t + s.phase + time * s.speed) +
    s.amp * 0.35 * Math.sin(s.f2 * t - s.phase - time * s.speed * 2) +
    extra;
  const x = (A + d) * Math.cos(t);
  const y = (B + d) * Math.sin(t);
  const r = (TILT * Math.PI) / 180;
  return [
    s.ring + x * Math.cos(r) - y * Math.sin(r),
    s.ring + x * Math.sin(r) + y * Math.cos(r),
  ];
}

// wide faint passes underneath, thin bright core on top = glow
function glow(ctx, path, width, alpha) {
  [
    [width * 10, "#4f46e5", 0.06],
    [width * 3.5, "#4f46e5", 0.18],
    [width, "#818cf8", 0.75],
  ].forEach(([w, color, a]) => {
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.globalAlpha = a * alpha;
    ctx.stroke(path);
  });
}

function drawStrands(canvas, time) {
  const ctx = canvas.getContext("2d");
  const scale = canvas.width / (W * BLEED);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";

  STRANDS.forEach((s) => {
    const path = new Path2D();
    for (let k = 0; k <= 160; k++) {
      path.lineTo(...point(s, (k / 160) * Math.PI * 2, time));
    }
    path.closePath();
    glow(ctx, path, s.width, 0.75 + 0.25 * Math.sin(time * 2 + s.phase));
  });

  // tendrils that split off the main strands and fade out
  BRANCHES.forEach((b, i) => {
    const s = STRANDS[b.strand];
    const start = b.at + time * 0.08;
    const path = new Path2D();
    for (let k = 0; k <= 30; k++) {
      const p = k / 30;
      const wiggle = Math.sin(p * 11 + i + time * 1.5) * 6 * p;
      path.lineTo(...point(s, start + p * b.length, time, b.reach * p * p + wiggle));
    }
    glow(ctx, path, 0.8, 0.45 + 0.25 * Math.sin(time * 1.3 + i));
  });
}

// position of icon i on the orbit after `turn` radians
function place(i, turn) {
  const t = (i / icons.length) * Math.PI * 2 + turn;
  const r = (TILT * Math.PI) / 180;
  const x = A * Math.cos(t) * Math.cos(r) - B * Math.sin(t) * Math.sin(r);
  const y = A * Math.cos(t) * Math.sin(r) + B * Math.sin(t) * Math.cos(r);
  const depth = (Math.sin(t) + 1) / 2; // 0 = back, 1 = front
  return {
    left: `${(50 + (x / W) * 100).toFixed(3)}%`,
    top: `${(50 + (y / H) * 100).toFixed(3)}%`,
    transform: `translate(-50%, -50%) scale(${(0.8 + depth * 0.35).toFixed(3)})`,
    opacity: (0.55 + depth * 0.45).toFixed(3),
  };
}

export default function WhyUsSection() {
  const box = useRef(null);
  const canvas = useRef(null);
  const refs = useRef([]);
  const turn = useRef(0);
  const time = useRef(3);
  const inView = useInView(box);
  const reduceMotion = useReducedMotion();

  const draw = useCallback(() => canvas.current && drawStrands(canvas.current, time.current), []);

  useEffect(() => {
    const el = canvas.current;
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      draw();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [draw]);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView) return;
    const dt = Math.min(delta, 50) / 1000;
    time.current += dt;
    turn.current += dt * ((Math.PI * 2) / SECONDS_PER_TURN);
    draw();
    refs.current.forEach((el, i) => el && Object.assign(el.style, place(i, turn.current)));
  });

  return (
    <section className="overflow-hidden bg-black px-6 py-16 text-white lg:px-16">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* orbit */}
        <div ref={box} className="relative mx-auto aspect-[624/640] w-[90%] max-w-[470px]">
          <canvas ref={canvas} className="pointer-events-none absolute -left-[15%] -top-[15%] h-[130%] w-[130%]" aria-hidden="true" />

          {icons.map(({ Icon, label }, i) => (
            <div key={label} ref={(el) => { refs.current[i] = el; }} style={place(i, 0)}
              role="img" aria-label={label}
              className="absolute grid aspect-square w-[12%] place-items-center rounded-full bg-black text-[#FF0020] shadow-[0_0_20px_4px_rgba(99,102,241,0.55)]">
              <Icon className="h-3/5 w-3/5" aria-hidden="true" />
            </div>
          ))}
        </div>

        {/* text */}
        <div className="space-y-10">
          {points.map(([title, body], i) => (
            <motion.div key={title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }}>
              <h3 className="text-xl font-bold md:text-2xl"><GradientCursiveText>{title} </GradientCursiveText></h3>
              <p className="text-xs leading-relaxed md:text-sm lg:text-base">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}