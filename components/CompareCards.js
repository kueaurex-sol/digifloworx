"use client";

import { X, CheckCircle2 } from "lucide-react";

const traditionalPoints = [
  "Four distinct supplier invoices with no shared ownership ",
  "Creatives are designed for bling rather than conversion",
  "Resources are being invested in marketing for a website which has an under-performing conversion process.",
];

const digifloworxPoints = [
  "One integrated performance management solution for end-to-end business ownership",
  "Fast media and design co-development process",
  "Exclusive conversion methodologies applied to $4.2M+ in sales",
];

export function CompareCards() {
  return (
    <section className="bg-black px-4 py-8">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        {/* Left — Traditional Agency Chaos */}
        <div className="rounded-2xl border border-white/10 bg-[#141414] p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
              Traditional Agency Chaos
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/60">
              Fragmented
            </span>
          </div>

          <h3 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            Disconnected channels leaking margin
          </h3>

          <p className="mb-8 text-sm leading-relaxed text-white/50 md:text-base">
            Brand assets are not conversion orientated. Media is also bought for
            creatives which are not in line with brand. Furthermore a non-ideal
            CMS is developed. Poor collaboration therefore occurs and there is
            slow movement in relation to KPIs.
          </p>

          <ul className="space-y-3">
            {traditionalPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2828]" />
                <span className="text-sm text-white/70">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right — DIGIFLOWORX Growth Engine */}
        <div className="rounded-2xl border border-[#FF0020]/30 bg-[#141414] p-8 shadow-[0_0_60px_-15px_rgba(255,0,32,0.35)]">
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF2828]">
              Digifloworx Growth Engine
            </span>
            <span className="rounded-full bg-[#FF0020] px-3 py-1 text-xs font-medium text-white shadow-[0_0_20px_-4px_rgba(255,0,32,0.7)]">
              Unified &amp; Compounding
            </span>
          </div>

          <h3 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
            One cohesive loop: Design | Code | Scale
          </h3>

          <p className="mb-8 text-sm leading-relaxed text-white/60 md:text-base">
            All typography, animation and coding as well as advertising
            messaging aligns around a common objective. Data about advertising
            is instantly used to inform changes to a landing page.
          </p>

          <ul className="space-y-3">
            {digifloworxPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2828]" />
                <span className="text-sm text-white/80">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
