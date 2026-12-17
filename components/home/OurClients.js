  // import CrossMarquee from "@/components/CrossMarquee";
  // import GradientCursiveText from "../GradientCursiveText";

  // const clients = [
  //   { name: "Client One", src: "/99acres.png" },
  //   { name: "Client Two", src: "/goldmen.png" },
  //   { name: "Client Three", src: "/hackculture.png" },
  //   { name: "Client Four", src: "/paytm.png" },
  //   { name: "Client Five", src: "/thub.png" },
  //   { name: "Client Six", src: "/digifloworx-logo-navbar.png" },
  // ];

  // export default function ClientsSection() {
  //   return(
  //     <div id="our-clients" className="lg:mt-20 md:mt-20 mt-12">
  //        <h1 className="text-center font-black lg:text-5xl md:text-3xl text-xl lg:px-20 md:px-20 px-4 lg:mb-4 md:mb-4 mb-2">
  //                   Our <GradientCursiveText>Clients</GradientCursiveText>
  //                 </h1>
  //     <CrossMarquee clients={clients} />
  //     </div>
  // )
  // }

"use client";

import { useEffect, useRef, useState } from "react";
import { Anton } from "next/font/google";

const anton = Anton({ subsets: ["latin"], weight: "400" });

const RED = "#FF0020";
const SCREENS = 3; // screen heights of scrolling the story takes

// edit names / files here (files live in /public)
const CLIENTS = [
  { title: "99acres", src: "/99acres.png" },
  { title: "Goldmen", src: "/goldmen.png" },
  { title: "HackCulture", src: "/hackculture.png" },
  { title: "Paytm", src: "/paytm.png" },
  { title: "T-Hub", src: "/thub.png" },
  { title: "Digifloworx", src: "/digifloworx-logo-navbar.png" },
];
const MARK = "/digifloworx-logo-navbar.png"; // small box beside the headline
const GREETING = "Our";
const NAME = "Clients";
const BIO = "Brands that chose one team instead of four.";

// ---- scroll story ----
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / (b - a));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeSine = (t) => 0.5 - 0.5 * Math.cos(Math.PI * t);

const PHASE = { bio: [0, 0.06], split: [0.08, 0.36], helix: [0.02, 0.62], grid: [0.53, 0.63], gridStagger: 0.026, calmOut: [0.04, 0.2], calmIn: [0.42, 0.58] };
const HELIX = { perTurn: 7, slices: 12, pitch: 1.04, tiltZ: -17, tiltX: -9 };

const headline = (p) => {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]));
  return { l1: t, l2: -t, gone: t >= 1 };
};
const helix = (p) => {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1]);
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t };
};
const gridCard = (p, i) => {
  const a = PHASE.grid[0] + i * PHASE.gridStagger;
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])));
};

const CSS = `
.hrh-root{position:relative;width:100%;isolation:isolate}
.hrh-root img{max-width:none;display:block}
.hrh-stage{position:sticky;top:0;overflow:hidden;color:#fff;background:#000;--hrh-g:clamp(16px,2.2vw,32px)}
.hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}
.hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}
.hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}
.hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:repeat-x;backface-visibility:hidden}
.hrh-line{position:absolute;left:0;top:0;white-space:nowrap;font-family:var(--hrh-font);font-weight:400;line-height:1;letter-spacing:-0.005em;text-transform:uppercase}
.hrh-ch{display:inline-block}
.hrh-port{position:absolute;left:0;top:0;overflow:hidden;background:${RED};display:grid;place-items:center}
.hrh-port img{width:70%;height:70%;object-fit:contain;filter:brightness(0) invert(1)}
.hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}
.hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}
.hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}
.hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}
.hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--hrh-g)}
.hrh-bio{margin:0;max-width:22em;font-size:clamp(14px,1.3vw,19px);font-weight:600;line-height:1.22}
.hrh-hint{font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;white-space:nowrap;color:${RED}}
.hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap;color:rgba(255,255,255,.6)}
.hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}
.hrh-card{position:absolute;left:0;top:0;opacity:0}
.hrh-card-img{position:relative;overflow:hidden;background:${RED}}
.hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover}
.hrh-cap{display:flex;justify-content:space-between;padding-top:10px;font-size:12px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1}
@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}
@keyframes hrh-port{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}
`;

const px = (v) => v.toFixed(2) + "px";
const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

// a red 3:2 card with the logo knocked out in white; returns a short blob URL
async function makeCard(src) {
  const W = 720, H = 480;
  const card = document.createElement("canvas");
  card.width = W;
  card.height = H;
  const c = card.getContext("2d");
  c.fillStyle = RED;
  c.fillRect(0, 0, W, H);
  try {
    const img = await loadImage(src);
    const k = Math.min((W * 0.58) / img.width, (H * 0.4) / img.height);
    const w = img.width * k, h = img.height * k;
    const mask = document.createElement("canvas");
    mask.width = Math.ceil(w);
    mask.height = Math.ceil(h);
    const m = mask.getContext("2d");
    m.drawImage(img, 0, 0, w, h);
    m.globalCompositeOperation = "source-in";
    m.fillStyle = "#fff";
    m.fillRect(0, 0, w, h);
    c.drawImage(mask, (W - w) / 2, (H - h) / 2);
  } catch {}
  const blob = await new Promise((r) => card.toBlob(r, "image/png"));
  return URL.createObjectURL(blob);
}

export default function ClientsSection() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const viewRef = useRef(null);
  const groupRef = useRef(null);
  const screwRef = useRef(null);
  const l1Ref = useRef(null);
  const l2Ref = useRef(null);
  const portRef = useRef(null);
  const countRef = useRef(null);
  const footRef = useRef(null);
  const gridRef = useRef(null);
  const [cards, setCards] = useState([]);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  // the ribbon carries 12 cards, so the six clients go round twice
  const tiles = cards.slice(0, 6);
  const ribbon = [...cards, ...cards].slice(0, 12).reverse();

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let live = true;
    let urls = [];
    (async () => {
      await document.fonts.load("400 100px " + anton.style.fontFamily).catch(() => {});
      urls = await Promise.all(CLIENTS.map((cl) => makeCard(cl.src)));
      if (!live) return urls.forEach((u) => URL.revokeObjectURL(u));
      setCards(urls.map((src, i) => ({ src, title: CLIENTS[i].title })));
      setReady(true);
    })();
    return () => {
      live = false;
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current, view = viewRef.current;
    const group = groupRef.current, screw = screwRef.current, l1 = l1Ref.current, l2 = l2Ref.current;
    const port = portRef.current, countEl = countRef.current, foot = footRef.current, grid = gridRef.current;
    if (!ready || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !countEl || !foot || !grid) return;
    const slices = Array.from(screw.children);
    const gridCards = Array.from(grid.children);
    const n = ribbon.length;
    const S = HELIX.slices;
    const L = { W: 0, H: 0, R: 0, cw: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0, zHead: 0, cols: 3, slot: [], tw: 0, th: 0, gridH: 0, top: 0, g: 0 };

    const layout = () => {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!W || !H) return;
      L.W = W; L.H = H;
      const mobile = W < 720;
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24;
      L.g = g;

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62);
      L.cw = U * 0.27;
      L.ch = L.cw / 1.5;
      L.dTheta = (Math.PI * 2) / HELIX.perTurn;
      L.R = L.cw / L.dTheta;
      L.pitch = L.ch * HELIX.pitch;
      L.persp = U * 1.05;
      view.style.perspective = px(L.persp);
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2);
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2);
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI;
      // two faces per slice, so the ribbon never shows reversed logos
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2;
        const i = Math.floor(k / (2 * S));
        const j = Math.floor(k / 2) % S;
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S);
        const y = -(L.pitch * a) / (Math.PI * 2);
        const el = slices[k];
        el.style.width = px(sw + 2);
        el.style.height = px(L.ch);
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch);
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px";
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "");
      }

      // headline, measured at 100px then fitted (Anton: cap height .86, baseline .925)
      L.zHead = -L.R * 0.45;
      const s = L.persp / (L.persp - L.zHead);
      l1.style.fontSize = "100px";
      l2.style.fontSize = "100px";
      const w1 = l1.offsetWidth, w2 = l2.offsetWidth;
      const cap = 0.86, base = 0.925;
      const lead = l1.querySelector("[data-lead]");
      const o2 = lead ? lead.offsetWidth / 100 : 0.5;
      const pw = cap * 0.8, gap = 0.06, lg = cap * 0.1;
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100);
      const bh = cap * 2 + lg;
      const f = Math.min((mobile ? 0.9 : 0.8) * W / bw, (mobile ? 0.36 : 0.47) * H / bh);
      const capH = cap * f;
      const left = -(bw * f) / 2 + (mobile ? 0 : W * 0.015);
      const topY = H * (mobile ? -0.08 : -0.06) - (bh * f) / 2;
      const place = (el, x, capTop) => {
        el.style.fontSize = px(f / s);
        el.dataset.x = String(x / s);
        el.dataset.y = String((capTop - base * f + capH) / s);
      };
      place(l1, left, topY);
      place(l2, left + o2 * f, topY + capH + lg * f);
      port.style.width = px((pw * f) / s);
      port.style.height = px(capH / s);
      port.dataset.x = String((left + (w1 / 100 + gap) * f) / s);
      port.dataset.y = String(topY / s);
      const baseline2 = topY + capH * 2 + lg * f;
      countEl.style.left = px(W / 2 + left);
      countEl.style.top = px(H / 2 + baseline2 + (mobile ? 22 : -countEl.offsetHeight));

      // closing grid: six cards, clear of the site's floating navbar
      const cols = mobile ? 2 : 3;
      const gx = mobile ? 12 : Math.round(g * 0.9);
      const gy = mobile ? 22 : Math.round(g * 1.2);
      L.cols = cols;
      L.tw = Math.min((W - 2 * g - (cols - 1) * gx) / cols, mobile ? 200 : 290);
      L.startX = (W - (cols * L.tw + (cols - 1) * gx)) / 2;
      L.th = L.tw / 1.5;
      const capRow = 22;
      const rows = Math.ceil(tiles.length / cols);
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy;
      L.top = mobile ? 84 : 104;
      L.slot = tiles.map((_, i) => ({ x: L.startX + (i % cols) * (L.tw + gx), y: Math.floor(i / cols) * (L.th + capRow + gy) }));
      gridCards.forEach((c) => {
        const img = c.firstElementChild;
        img.style.width = px(L.tw);
        img.style.height = px(L.th);
        c.style.width = px(L.tw);
      });
      draw(true);
    };

    let cur = 0, goal = 0;
    const shade = new Float32Array(slices.length).fill(-1);
    const draw = (force) => {
      const p = cur;
      const { W, H } = L;
      if (!W) return;
      const calm = reduced;
      const hd = headline(p);
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1;
      const shift = W * 0.95;
      const z = L.zHead;
      const s = L.persp / (L.persp - z);
      const setHead = (el, dx) => {
        el.style.transform = "translate3d(" + px(Number(el.dataset.x) + dx / s) + "," + px(Number(el.dataset.y)) + "," + px(z) + ")";
        el.style.opacity = calm ? String(out) : hd.gone ? "0" : "1";
      };
      setHead(l1, calm ? 0 : hd.l1 * shift);
      setHead(port, calm ? 0 : hd.l1 * shift);
      setHead(l2, calm ? 0 : hd.l2 * shift);
      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1]);
      foot.style.opacity = String(1 - bioT);
      foot.style.transform = "translateY(" + px(bioT * 40) + ")";
      const cT = calm ? 1 - out : seg(p, PHASE.split[0], PHASE.split[0] + 0.08);
      countEl.style.opacity = String(1 - cT);
      countEl.style.transform = "translateX(" + px(-cT * 30) + ")";

      // ribbon
      const hx = helix(p);
      if (calm || hx.t <= 0 || hx.t >= 1) group.style.visibility = "hidden";
      else {
        group.style.visibility = "visible";
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2);
        const reach = H / 2 + span / 2 + L.ch * 1.6;
        const rise = reach - hx.rise * 2 * reach;
        const phi = hx.spin;
        const screwY = -(L.pitch * phi) / (Math.PI * 2);
        group.style.transform =
          "translate3d(" + px(-W * 0.04) + "," + px(rise + span / 2 - screwY) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)";
        screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")";
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S));
          const j = Math.floor(k / 2) % S;
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi;
          const c = k % 2 ? -Math.cos(a) : Math.cos(a);
          if (c < -0.05) continue;
          const b = 0.82 + 0.18 * Math.max(0, c); // 1 = no shading, lower = darker edges
          if (force || Math.abs(b - shade[k]) > 0.006) {
            shade[k] = b;
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")";
          }
        }
      }

      // grid
      const scrollY = easeInOut(seg(p, 0.8, 1));
      const avail = H - L.top - L.g;
      const landY = H * 0.4;
      const endY = L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH;
      const baseY = landY + (endY - landY) * scrollY;
      for (let i = 0; i < gridCards.length; i++) {
        const el = gridCards[i];
        const slot = L.slot[i];
        const t = calm ? seg(p, PHASE.calmIn[0], PHASE.calmIn[1]) : gridCard(p, i);
        if (t <= 0) { el.style.opacity = "0"; continue; }
        const img = el.firstElementChild;
        const cap = el.lastElementChild;
        if (calm) {
          el.style.opacity = String(t);
          el.style.transform = "translate(" + px(slot.x) + "," + px(baseY + slot.y) + ")";
          cap.style.opacity = "1";
          continue;
        }
        // each card arrives from its own side so none crosses a landed one
        const k = 1 - t;
        const grow = 1 + 0.4 * k;
        const w = L.tw * grow, h = L.th * grow;
        const row = Math.floor(i / L.cols), col = i % L.cols;
        const sx = slot.x - (w - L.tw) / 2;
        const sy = baseY + slot.y;
        let fromX = sx, fromY = sy;
        if (row > 0) fromY = H + h * 0.1;
        else if (col === 0) fromX = -w * 1.05;
        else if (col === L.cols - 1) fromX = W + w * 0.05;
        else fromY = -h * 1.05;
        img.style.width = px(w);
        img.style.height = px(h);
        el.style.width = px(w);
        el.style.opacity = String(Math.min(1, t * 3));
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : "";
        el.style.transform = "translate(" + px(sx + (fromX - sx) * k) + "," + px(sy + (fromY - sy) * k) + ") perspective(" + px(L.persp) + ") rotateX(" + (k * 16).toFixed(2) + "deg)";
        cap.style.opacity = String(seg(t, 0.8, 1));
      }
    };

    const target = () => {
      const r = root.getBoundingClientRect();
      const run = r.height - stage.offsetHeight;
      return run > 0 ? clamp01(-r.top / run) : 0;
    };
    let raf = 0, last = performance.now(), visible = true;
    const tick = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      goal = target();
      if (reduced) cur = goal;
      else {
        cur += (goal - cur) * (1 - Math.exp(-dt / 110));
        if (Math.abs(goal - cur) < 0.00005) cur = goal;
      }
      draw();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    // the loop sleeps while the section is off screen
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(root);
    const ro = new ResizeObserver(layout);
    ro.observe(stage);
    layout();
    cur = target();
    draw(true);
    root.setAttribute("data-ready", "true");
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [ready, reduced]);

  const letters = (text, delay0) =>
    Array.from(text).map((c, i) => (
      <span key={i} className="hrh-ch" style={{ animationDelay: delay0 + i * 0.045 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.12em" }} /> : c}
      </span>
    ));

  return (
    <section id="our-clients" ref={rootRef} className="hrh-root" aria-label="Our Clients"
      style={{ height: `calc(100svh * ${SCREENS + 1})`, "--hrh-font": anton.style.fontFamily }}>
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height: "100svh", width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h2 ref={l1Ref} className="hrh-line" style={{ margin: 0 }}>
              <span data-lead="" style={{ display: "inline-block" }}>{letters(GREETING + " ", 0.08)}</span>
            </h2>
            <div ref={portRef} className="hrh-port" aria-hidden="true">
              <img src={MARK} alt="" draggable={false} />
            </div>
            <div ref={l2Ref} className="hrh-line" style={{ color: RED }} aria-hidden="true">{letters(NAME, 0.3)}</div>
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="hrh-slice" style={{ backgroundImage: `url(${pr.src})` }} />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>( {CLIENTS.length} clients )</span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => (
            <div key={i} className="hrh-card">
              <div className="hrh-card-img"><img src={pr.src} alt={pr.title} draggable={false} /></div>
              <div className="hrh-cap" style={{ opacity: 0 }}>
                <span>{pr.title}</span>
                <span>{i + 1}/{tiles.length}</span>
              </div>
            </div>
          ))}
        </div>

        <div ref={footRef} className="hrh-foot">
          <p className="hrh-bio hrh-fade">{BIO}</p>
          <span className="hrh-hint hrh-fade">Scroll down</span>
        </div>
      </div>
    </section>
  );
}