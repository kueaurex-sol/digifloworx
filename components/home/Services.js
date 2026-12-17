 // "use client";

 // import CardsRotateSlider from "@/components/CardsRotateSlider";
 // import GradientCursiveText from "@/components/GradientCursiveText";

 // const services = [
 //   {
 //     poster: {
 //       title: "Brand Design & Identity",
 //       tags: "Logo design, brand identity, brand guidelines, visual language, marketing collateral, social media branding.",
 //     },
 //   },
 //   {
 //     poster: {
 //       title: "Performance Marketing",
 //       tags: "Paid social, paid search, digital campaign strategy, lead generation, conversion optimization.",
 //     },
 //   },
 //   {
 //     poster: {
 //       title: "UI/UX & Web Development",
 //       tags: "Website design, landing pages, mobile app UI, design systems, prototyping, responsive & ecommerce builds.",
 //     },
 //   },
 //   {
 //     poster: {
 //       title: "SEO & Content Strategy",
 //       tags: "Technical SEO, on-page optimization, content strategy, organic growth systems.",
 //     },
 //   },
 //   {
 //     poster: {
 //       title: "Creative & Content Production",
 //       tags: "Graphic design, motion graphics, video editing, reels & short-form content, promotional videos.",
 //     },
 //   },
 //   {
 //     poster: {
 //       title: "Photography & Visual Production",
 //       tags: "Brand photography, product photography, real estate drone videography, event coverage, cinematic visuals.",
 //     },
 //   },
 // ];

 // export default function Services() {
 //   return (
 //     <section id="services" className="bg-black">
 //       <div className="px-[6vw] pt-24 pb-12 text-center">
 //         <h2 className="font-black text-white text-4xl leading-tight ">
 //           A full-stack growth <GradientCursiveText>operating system.</GradientCursiveText> 
 //         </h2>
 //         <p className="text-white/60 text-[1.1vw] mt-4 max-md:text-[3.2vw]">
 //           Everything a modern brand needs to scale, under one roof.
 //         </p>
 //       </div>

 //       <CardsRotateSlider
 //         images={services}
 //         rotationAmount={1.1}
 //         verticalDrift={1.2}
 //         perspective={1000}
 //         showCaptions={false}
 //       />
 //     </section>
 //   );
 // }

"use client";
import { useEffect, useRef, useState } from "react";
import GradientCursiveText from "@/components/GradientCursiveText";

const RED = "#FF0020";
const AUTOPLAY_MS = 4000;

const services = [
  { title: "Photography & Visual Production", art: "camera", items: [
    ["Commercial & Brand Photography", "Lifestyle campaigns, executive portraits, and brand storytelling shoots."],
    ["Product & E-Commerce Photography", "Studio product shoots, catalog imagery, and styled flat-lays."],
    ["Aerial & Real Estate Production", "Licensed drone videography, architectural walkthroughs, and property showcases."],
    ["Cinematography & Event Coverage", "Multi-camera promotional films, commercial shoots, and live corporate/brand event coverage."],
  ] },
  { title: "Brand Design & Identity", art: "brand", items: [
    ["Visual Identity Systems", "Logo design, typography, color palettes, and comprehensive brand guidelines."],
    ["Brand Language & Collateral", "Print and digital marketing materials, pitch decks, packaging, and social media brand kits."],
  ] },
  { title: "Creative & Motion Design", art: "motion", items: [
    ["Graphic & Campaign Design", "Ad creatives, social media graphics, infographics, and digital assets."],
    ["Motion Graphics & Post-Production", "2D/3D motion graphics, commercial video editing, and high-retention short-form content (Reels & Shorts)."],
  ] },
  { title: "UI/UX & Web Development", art: "web", items: [
    ["UI/UX & Product Design", "Wireframing, interactive prototyping, mobile app UI, and scalable design systems."],
    ["Web Design & Development", "Custom responsive websites, high-converting landing pages, and full-scale e-commerce builds."],
  ] },
  { title: "Growth & Performance Marketing", art: "growth", items: [
    ["Paid Media & Acquisition", "Paid search (PPC), paid social campaigns, digital campaign strategy, and lead generation."],
    ["CRO & Organic Growth", "Conversion rate optimization, technical & on-page SEO, and content strategy."],
  ] },
];

const R = 0.09; // curl radius, in stage heights
const DIR = [1 / Math.hypot(1, 0.4), -0.4 / Math.hypot(1, 0.4)]; // lifts bottom-right corner

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v=p*0.5+0.5; gl_Position=vec4(p,0.0,1.0); }`;

const FRAG = `
precision highp float;
uniform sampler2D u_from, u_to;
uniform vec2 u_res, u_dir;
uniform float u_img, u_fold, u_turn;
uniform vec3 u_paper;
varying vec2 v;
const float R = ${R};
const float PI = 3.14159265;

vec3 cover(sampler2D t, vec2 P){
  float a = u_res.x / u_res.y;
  vec2 uv = vec2(P.x / a, P.y);
  vec2 s = a > u_img ? vec2(1.0, u_img / a) : vec2(a / u_img, 1.0);
  return texture2D(t, (uv - 0.5) * s + 0.5).rgb;
}
float sd(vec2 P){
  vec2 h = vec2(u_res.x / u_res.y, 1.0) * 0.5;
  vec2 q = abs(P - h) - h;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float on(vec2 P){ return clamp(0.5 - sd(P) * u_res.y / 1.2, 0.0, 1.0); }
vec3 back(vec2 P, float light){
  float lum = dot(cover(u_from, P), vec3(0.299, 0.587, 0.114));
  return u_paper * mix(1.0, 0.72 + 0.28 * lum, 0.35) * light;
}
float shine(float t){
  float d = max(dot(vec2(sin(t), -cos(t)), vec2(0.33, 0.944)), 0.0);
  return 0.64 + 0.34 * d + pow(d, 14.0) * 0.07;
}
void main(){
  vec2 p = vec2(v.x * u_res.x / u_res.y, v.y);
  if (u_turn < 0.5) { gl_FragColor = vec4(cover(u_from, p), 1.0); return; }
  float d = dot(p, u_dir), f = u_fold;
  // next sheet, with the roll's shadow on it
  float along = 1.0 - smoothstep(0.0, R * 0.8, sd(p + u_dir * (f + R * PI * 0.5 - d)));
  vec3 col = cover(u_to, p) * (1.0 - 0.42 * along * exp(-max(d - f - R, 0.0) / (R * 0.8)) * step(f, d));
  // flat part of the current sheet
  vec2 laid = p + u_dir * (2.0 * f + PI * R - 2.0 * d);
  if (d < f) col = cover(u_from, p) * (1.0 - 0.3 * exp(-max(sd(laid), 0.0) / (R * 0.28)));
  // the roll
  if (d >= f && d <= f + R) {
    float a = asin(clamp((d - f) / R, 0.0, 1.0));
    vec2 under = p + u_dir * (f + R * a - d);
    col = mix(col, cover(u_from, under) * (0.42 + 0.6 * max(dot(vec2(-sin(a), cos(a)), vec2(0.33, 0.944)), 0.0)), on(under));
    vec2 over = p + u_dir * (f + R * (PI - a) - d);
    col = mix(col, back(over, shine(PI - a)), on(over));
  }
  // flipped-over back lying on top
  if (d < f) col = mix(col, back(laid, shine(PI)), on(laid));
  gl_FragColor = vec4(col, 1.0);
}`;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

// [background, text, accent] for each sheet
const PALETTES = [
  ["#050505", "#ffffff", RED],
  [RED, "#ffffff", "#0a0a0a"],
  ["#050505", "#ffffff", RED],
  [RED, "#ffffff", "#0a0a0a"],
  ["#050505", "#ffffff", RED],
];

const circle = (c, x, y, r, fill) => {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
};

// one large flat shape per service, centred on (x, y) with size r
const MOTIFS = [
  (c, x, y, r, ink, accent) => { // lens
    [[1, accent], [0.78, "#111"], [0.58, accent], [0.38, "#111"]].forEach(([k, f]) => circle(c, x, y, r * k, f));
    circle(c, x - r * 0.16, y - r * 0.16, r * 0.08, "#fff");
  },
  (c, x, y, r, ink, accent) => { // identity shapes
    circle(c, x - r * 0.3, y - r * 0.3, r * 0.65, accent);
    c.fillStyle = ink;
    c.fillRect(x - r * 0.05, y - r * 0.05, r, r);
    c.fill(new Path2D(`M${x - r} ${y + r * 0.95} L${x - r * 0.4} ${y} L${x + r * 0.2} ${y + r * 0.95} Z`));
  },
  (c, x, y, r, ink, accent) => { // play with speed stripes
    c.fillStyle = accent;
    [-0.5, 0, 0.5].forEach((k, i) => c.fillRect(x - r * (1.5 - i * 0.15), y + r * k - r * 0.07, r * 0.8, r * 0.14));
    c.fillStyle = ink;
    c.fill(new Path2D(`M${x - r * 0.45} ${y - r} L${x + r} ${y} L${x - r * 0.45} ${y + r} Z`));
  },
  (c, x, y, r, ink, accent) => { // layered screens
    ["#2b0208", "#7a0014", accent].forEach((f, i) => {
      c.fillStyle = f;
      c.fillRect(x - r * 1.1 + i * r * 0.22, y - r * 0.9 + i * r * 0.22, r * 1.8, r * 1.3);
    });
    c.fillStyle = ink;
    c.fillRect(x - r * 0.45, y - r * 0.2, r * 0.9, r * 0.12);
    c.fillRect(x - r * 0.45, y + r * 0.05, r * 0.55, r * 0.12);
  },
  (c, x, y, r, ink, accent) => { // rising bars
    [0.5, 0.85, 1.2, 1.9].forEach((h, i) => {
      c.fillStyle = i === 3 ? accent : ink;
      c.fillRect(x - r + i * r * 0.55, y + r - r * h, r * 0.4, r * h);
    });
  },
];

function wrap(c, text, x, y, width, lineHeight) {
  let row = "";
  text.split(" ").forEach((word) => {
    const next = row ? `${row} ${word}` : word;
    if (row && c.measureText(next).width > width) {
      c.fillText(row, x, y);
      y += lineHeight;
      row = word;
    } else row = next;
  });
  c.fillText(row, x, y);
  return y + lineHeight;
}

// painted at the stage's exact size, so nothing is ever cropped
function paintSheet(i, W, H, dpr, font) {
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);
  const [bg, ink, accent] = PALETTES[i];
  const service = services[i];
  const wide = W >= 900;
  const pad = Math.max(24, W * 0.07);
  const colW = wide ? W * 0.45 : W - pad * 2;

  for (let k = 1; k > 0.5; k -= 0.06) {
    c.globalAlpha = 1;
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);
    c.globalAlpha = wide ? 1 : 0.18;
    const r = wide ? Math.min(W * 0.15, H * 0.27) : W * 0.3;
    MOTIFS[i](c, W * (wide ? 0.75 : 0.66), H * (wide ? 0.52 : 0.78), r, ink, accent);
    c.globalAlpha = 1;

    // c.textBaseline = "top";
    // c.fillStyle = bg === RED ? ink : accent;
    // const num = Math.min(H * 0.16, 140) * k;
    // c.font = `900 ${num}px ${font}`;
    // let y = Math.max(24, H * 0.07);
    // c.fillText(`0${i + 1}`, pad, y);
    // y += num * 1.2;

    // c.fillStyle = ink;
    // const title = Math.max(24, Math.min(W * 0.03, 50)) * k;
    // c.font = `600 ${title}px ${font}`;
    // y = wrap(c, service.title, pad, y, colW, title * 1.15) + 20 * k;

    // service.items.forEach(([name, text]) => {
    //   c.globalAlpha = 1;
    //   c.font = `700 ${17 * k}px ${font}`;
    //   y = wrap(c, name, pad, y, colW, 23 * k);
    //   c.globalAlpha = 0.72;
    //   c.font = `400 ${15 * k}px ${font}`;
    //   y = wrap(c, text, pad, y, colW, 21 * k) + 14 * k;
    // });
        c.textBaseline = "top";
    c.fillStyle = bg === RED ? ink : accent;
    const num = Math.min(H * 0.11, 88) * k;       // big number (was 140)
    c.font = `900 ${num}px ${font}`;
    let y = Math.max(24, H * 0.09);
    c.fillText(`0${i + 1}`, pad, y);
    y += num * 1.2;

    c.fillStyle = ink;
    const title = Math.max(20, Math.min(W * 0.022, 34)) * k;  // service title (was 50)
    c.font = `600 ${title}px ${font}`;
    y = wrap(c, service.title, pad, y, colW, title * 1.15) + 16 * k;

    service.items.forEach(([name, text]) => {
      c.globalAlpha = 1;
      c.font = `700 ${14 * k}px ${font}`;          // item name (was 17)
      y = wrap(c, name, pad, y, colW, 20 * k);
      c.globalAlpha = 0.72;
      c.font = `400 ${13 * k}px ${font}`;          // description (was 15)
      y = wrap(c, text, pad, y, colW, 18 * k) + 12 * k;
    });
    if (y < H - 12) break; // otherwise retry with smaller type
  }
  return canvas;
}

function PaperCurlCarousel() {
  const canvasRef = useRef(null);
  const engine = useRef(null);
  const drag = useRef(null);
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false); // pauses autoplay while peeking or dragging
  const [reduced, setReduced] = useState(false);
  const n = services.length;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const canvas = canvasRef.current;
    const gl = canvas.getContext("webgl");
    if (!gl) return;
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const u = (name) => gl.getUniformLocation(program, name);

    let textures = [];
    let raf = 0;
    let alive = true;
    const state = { cur: 0, turn: null };

    // fold positions: rest = flat, gone = fully turned
    const ends = () => {
      const rest = (canvas.width / canvas.height) * DIR[0] + 0.001;
      return { rest, gone: DIR[1] - R * 1.6 };
    };

    const draw = () => {
      const t = state.turn;
      const from = textures[t ? (t.back ? t.target : state.cur) : state.cur];
      const to = textures[t ? (t.back ? state.cur : t.target) : state.cur];
      if (!from) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, from);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, to);
      gl.uniform1i(u("u_to"), 1);
      gl.uniform2f(u("u_res"), canvas.width, canvas.height);
      gl.uniform2f(u("u_dir"), DIR[0], DIR[1]);
      gl.uniform1f(u("u_img"), canvas.width / canvas.height);
      gl.uniform3f(u("u_paper"), 0.72, 0, 0.09); // back of the page: deep red
      gl.uniform1f(u("u_turn"), t ? 1 : 0);
      if (t) {
        const { rest, gone } = ends();
        gl.uniform1f(u("u_fold"), rest + (gone - rest) * (t.back ? 1 - t.p : t.p));
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const animate = (end, ms) => {
      cancelAnimationFrame(raf);
      const t = state.turn;
      const start = t.p;
      const t0 = performance.now();
      const frame = (now) => {
        const k = Math.min(Math.max((now - t0) / ms, 0), 1);
        t.p = start + (end - start) * (1 - Math.pow(1 - k, 3));
        if (k === 1 && (end === 0 || end === 1)) {
          if (end === 1) state.cur = t.target;
          state.turn = null;
        }
        draw();
        if (k < 1) raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    };

    // get a turn ready in one direction, reusing a lifted corner if it matches
    const prepare = (back) => {
      let t = state.turn;
      if (t && (!t.peek || t.back !== back)) {
        if (!t.peek) state.cur = t.target;
        t = state.turn = null;
      }
      if (!t) t = state.turn = { back, target: (state.cur + (back ? -1 : 1) + n) % n, p: 0, peek: true };
      return t;
    };

    engine.current = {
      state, draw, animate, prepare,
      turn(back) {
        const t = prepare(back);
        t.peek = false;
        setIndex(t.target);
        animate(1, 1100);
      },
      peek(side) {
        const t = state.turn;
        if (t && !t.peek) return;
        if (!side) { if (t) animate(0, 250); return; }
        const back = side < 0;
        if (t && t.back === back) return;
        prepare(back);
        const { rest, gone } = ends();
        animate((back ? R * 0.6 + 0.09 : 0.24) / (rest - gone), 300);
      },
    };

    const build = async () => {
      await document.fonts.ready;
      const W = canvas.clientWidth;
      const H = canvas.clientHeight;
      if (!alive || !W || !H) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      const font = getComputedStyle(canvas).fontFamily;
      textures.forEach((t) => gl.deleteTexture(t));
      textures = services.map((_, i) => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paintSheet(i, W, H, dpr, font));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        return texture;
      });
      draw();
    };
    const observer = new ResizeObserver(build);
    observer.observe(canvas);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteProgram(program);
    };
  }, []);

  const zone = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    return x > 0.86 ? 1 : x < 0.14 ? -1 : 0;
  };

  const down = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const box = e.currentTarget.getBoundingClientRect();
    drag.current = { x: e.clientX, width: box.width, back: e.clientX - box.left < box.width / 2, moved: false };
    setHeld(true);
  };

  const move = (e) => {
    const d = drag.current;
    if (!d) {
      if (e.pointerType !== "mouse" || reduced) return;
      const side = zone(e);
      engine.current?.peek(side);
      setHeld(side !== 0);
      return;
    }
    const travel = (d.back ? e.clientX - d.x : d.x - e.clientX) / d.width;
    if (Math.abs(e.clientX - d.x) > 6) d.moved = true;
    if (!d.moved) return;
    const t = engine.current.prepare(d.back);
    t.p = Math.min(Math.max(travel, 0), 1);
    engine.current.draw();
  };

  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setHeld(false);
    const t = engine.current.state.turn;
    if (!d.moved || (t && t.p > 0.25)) engine.current.turn(d.back);
    else if (t) engine.current.animate(0, 300);
  };

  const leave = () => {
    if (drag.current) return;
    engine.current?.peek(0);
    setHeld(false);
  };

  const button = "relative grid h-11 w-11 place-items-center rounded-full border border-white/20 text-xl hover:border-white/60";

  return (
    // <div className="flex h-[100svh] min-h-[640px] flex-col bg-black text-white">
    <div className="flex min-h-0 flex-1 flex-col bg-black text-white">
      <style>{"@keyframes ring{to{stroke-dashoffset:0}}"}</style>
      <canvas ref={canvasRef} tabIndex={0} aria-label="Services. Drag the page or use the arrow keys."
        className="min-h-0 w-full flex-1 cursor-grab touch-pan-y select-none"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") engine.current?.turn(false);
          if (e.key === "ArrowLeft") engine.current?.turn(true);
        }} />

      {/* the same content as real text, for screen readers and search engines */}
      <div className="sr-only">
        {services.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            {s.items.map(([name, text]) => <p key={name}>{name}: {text}</p>)}
          </div>
        ))}
      </div>

      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-t border-white/10 px-4 md:px-6">
        <p className="truncate text-sm">
          <span className="mr-5 text-white/50"><b className="text-white">0{index + 1}</b> / 0{n}</span>
          <b>{services[index].title}</b>
        </p>
        <div className="flex gap-2">
          <button type="button" className={button} onClick={() => engine.current?.turn(true)} aria-label="Previous service">‹</button>
          <button type="button" className={button} onClick={() => engine.current?.turn(false)} aria-label="Next service">
            ›
            {!reduced && (
              <svg key={index} viewBox="0 0 44 44" className="pointer-events-none absolute -inset-px -rotate-90" aria-hidden="true">
                <circle cx="22" cy="22" r="21" fill="none" stroke={RED} strokeWidth="2"
                  strokeDasharray="132" strokeDashoffset="132"
                  style={{ animation: `ring ${AUTOPLAY_MS}ms linear forwards`, animationPlayState: held ? "paused" : "running" }}
                  onAnimationEnd={() => engine.current?.turn(false)} />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="flex h-[100svh] min-h-[560px] flex-col bg-black text-white mb-12">
      <div className="shrink-0 px-6 pb-5 pt-24 text-center md:pt-28">
        <h2 className="text-2xl font-black leading-tight md:text-4xl">
          A full-stack growth <GradientCursiveText>operating system.</GradientCursiveText>
        </h2>
        <p className="mt-1 text-sm text-white/60 md:text-base">
          Everything a modern brand needs to scale, under one roof.
        </p>
      </div>
      <PaperCurlCarousel />
    </section>
  );
}