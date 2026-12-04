import { useRevealContainer } from "../hooks/useReveal";
import { GREENVALLEY_PRODUCTS, LIBASE2 } from "../lib/data";
import {
  Satellite,
  Gauge,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

const FEATURE_ICONS = [Satellite, Gauge, ScanLine, ShieldCheck];

export default function Technology() {
  const ref = useRevealContainer();

  return (
    <section id="technology" ref={ref} className="noise relative overflow-hidden bg-stone-warm">
      <div className="grid-survey absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-28 lg:px-10 lg:py-36">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <div className="reveal flex items-center gap-3">
            <span className="h-px w-10 bg-gold-600" />
            <span className="font-mono text-[11px] tracking-[0.35em] text-forest-600">
              TECHNOLOGY SPOTLIGHT
            </span>
          </div>
          <h2 className="reveal reveal-delay-1 font-display mt-6 text-4xl leading-[1.05] font-extrabold tracking-tight text-forest-950 sm:text-5xl lg:text-[56px]">
            Authorized distributor for
            <br />
            <span className="text-gold-gradient">GreenValley</span> products
          </h2>
          <img
            src="images/greenvalley/greenvalley-logo.png"
            alt="GreenValley International logo"
            className="reveal reveal-delay-1 mt-6 h-24 w-auto rounded-xl"
            loading="lazy"
          />
          <p className="reveal reveal-delay-2 mt-6 text-[15px] leading-relaxed text-forest-900/70">
            Landgrid Uganda Limited supplies and supports GreenValley handheld SLAM LiDAR,
            UAV LiDAR, mobile laser scanning systems and LiDAR360 software in Uganda,
            while also deploying the same technology on our own projects.
          </p>
        </div>

        <div className="reveal mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GREENVALLEY_PRODUCTS.slice(0, 4).map((product) => (
            <div key={product.name} className="rounded-2xl border border-forest-800/10 bg-white p-4 shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-32 w-full object-contain"
                loading="lazy"
              />
              <div className="font-mono mt-3 text-[9px] tracking-[0.22em] text-gold-600">
                {product.category.toUpperCase()}
              </div>
              <h3 className="font-display mt-1 text-[15px] font-extrabold text-forest-950">
                {product.name}
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-forest-900/65">
                {product.tagline}
              </p>
            </div>
          ))}
        </div>

        {/* LiBase2 spotlight */}
        <div className="reveal grid overflow-hidden rounded-3xl bg-forest-950 lg:grid-cols-2">
          {/* Product visual */}
          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[560px]">
            <img
              src={LIBASE2.image}
              alt="LiBase2 RTK GNSS receiver"
              className="absolute inset-0 h-full w-full bg-white object-contain p-10 transition-transform duration-[1.6s] ease-out hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-forest-950/30" />
            <div className="absolute top-6 left-6 rounded-full border border-gold-500/40 bg-forest-950/70 px-4 py-1.5 backdrop-blur-sm">
              <span className="font-mono text-[10px] tracking-[0.3em] text-gold-400">
                FLAGSHIP PRODUCT
              </span>
            </div>
            {/* Spec float */}
            <div className="absolute bottom-6 left-6 flex gap-8 rounded-2xl border border-forest-600/40 bg-forest-950/80 px-6 py-4 backdrop-blur-md">
              {LIBASE2.specs.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <div className="font-display text-[15px] font-extrabold text-ivory">{s.value}</div>
                  <div className="font-mono mt-0.5 text-[8px] tracking-[0.2em] text-forest-300">
                    {s.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-8 sm:p-12 lg:p-14">
            <div className="font-mono text-[10px] tracking-[0.35em] text-gold-500">
              {LIBASE2.subtitle.toUpperCase()}
            </div>
            <h3 className="font-display mt-3 text-4xl font-extrabold tracking-tight text-ivory sm:text-5xl">
              {LIBASE2.name}
            </h3>
            <p className="mt-5 text-[14px] leading-relaxed text-forest-100/75">
              {LIBASE2.intro}
            </p>

            <ul className="mt-8 space-y-5">
              {LIBASE2.features.map((f, i) => {
                const Icon = FEATURE_ICONS[i];
                return (
                  <li key={f.title} className="group flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-forest-700 bg-forest-900 text-gold-500 transition-colors duration-300 group-hover:border-gold-500/50">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="font-display block text-[14px] font-bold text-ivory">
                        {f.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-relaxed text-forest-100/65">
                        {f.text}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-9 flex flex-wrap gap-2">
              {LIBASE2.industries.map((ind) => (
                <span
                  key={ind}
                  className="rounded-full bg-forest-800/80 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-forest-200"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
