import { HeroVideo } from "./HeroVideo";
import { ThreatTester } from "./ThreatTester";

export function Hero() {
  return (
    <section className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_48%_62%_at_74%_42%,rgba(16,185,129,0.17),transparent_72%)]" />
      <div className="mx-auto grid max-w-[1360px] items-center gap-x-6 gap-y-8 px-5 pb-8 pt-10 sm:px-8 lg:grid-cols-12 lg:pt-8">
        <div className="min-w-0 lg:col-span-5">
          <h1 className="text-balance font-display text-[clamp(2.75rem,4.3vw,3.9rem)] leading-[0.98] tracking-[-0.015em]">
            The Invisible Guardrail For Your Data.
          </h1>
          <p className="mt-5 max-w-[33rem] text-lg leading-relaxed text-sage">
            Aegis DLP watches silently at the edge of your systems. No friction for your team. Zero leaks across endpoints, clouds, and code.
          </p>
          <p className="mt-2 max-w-[33rem] text-sm leading-relaxed text-sage">
            <strong className="font-semibold text-mint">Today:</strong> Windows endpoints, Chrome and Edge uploads, and Gmail. Cloud and code repository coverage is planned.
          </p>

          <ThreatTester />

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#download"
              className="cta-glow inline-flex items-center justify-center whitespace-nowrap rounded-full bg-mint px-6 py-3 font-semibold text-ink transition-colors duration-300 hover:bg-[#6ee7b7]"
            >
              Deploy the Shield →
            </a>
            <a
              href="#cli"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-line px-5 py-3 font-medium transition-colors duration-300 hover:border-mint/50 hover:bg-surface"
            >
              Run policy check locally (CLI)
            </a>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7 lg:-ml-10 lg:-mr-24">
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}
