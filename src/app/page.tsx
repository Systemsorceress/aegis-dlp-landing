import { Architecture } from "@/components/Architecture";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Footer } from "@/components/Footer";
import { GetStarted } from "@/components/GetStarted";
import { Hero } from "@/components/Hero";
import { HowItDetects } from "@/components/HowItDetects";
import { Navbar } from "@/components/Navbar";

export default function Page() {
  return (
    <>
      <a href="#main" className="sr-only rounded-lg bg-mint px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <FeatureStrip />
        <HowItDetects />
        <Architecture />
        <GetStarted />
      </main>
      <Footer />
    </>
  );
}
