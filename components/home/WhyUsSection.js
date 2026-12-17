"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useReducedMotion } from "framer-motion";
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

// ring shape, in SVG units
const W = 624, H = 640, A = 312, B = 215, TILT = -52, OFFSET = 31;
const SECONDS_PER_TURN = 24;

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
  const refs = useRef([]);
  const turn = useRef(0);
  const reduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    turn.current += (delta / 1000) * ((Math.PI * 2) / SECONDS_PER_TURN);
    refs.current.forEach((el, i) => el && Object.assign(el.style, place(i, turn.current)));
  });

  return (
    <section className="overflow-hidden bg-black px-6 py-16 text-white lg:px-16">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* orbit */}
        <div className="relative mx-auto aspect-[624/640] w-[90%] max-w-[470px]">
          <svg viewBox={`${-W / 2} ${-H / 2} ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            {[-OFFSET, OFFSET].map((o) => (
              <ellipse key={o} cx={o} cy={o} rx={A} ry={B} transform={`rotate(${TILT} ${o} ${o})`}
                fill="none" stroke="#4b0b8c" strokeWidth="6"
                style={{ filter: "drop-shadow(0 0 10px #42087b)" }} />
            ))}
          </svg>

          {icons.map(({ Icon, label }, i) => (
            <div key={label} ref={(el) => { refs.current[i] = el; }} style={place(i, 0)}
              role="img" aria-label={label}
              className="absolute grid aspect-square w-[12%] place-items-center rounded-full bg-black text-[#FF0020]">
              <Icon className="h-4/5 w-4/5" aria-hidden="true" />
            </div>
          ))}
        </div>

        {/* text */}
        <div className="space-y-10">
          {points.map(([title, body], i) => (
            <motion.div key={title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }}>
             <h3 className="text-xl font-bold md:text-2xl"><GradientCursiveText>{title} </GradientCursiveText> </h3>
              <p className=" lg:text-md md:text-sm text-xs leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}