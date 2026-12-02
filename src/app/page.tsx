import { BootScreen } from "@/components/boot-screen";
import { CrtOverlay } from "@/components/crt-overlay";
import { DotGrid } from "@/components/dot-grid";
import { Shell } from "@/components/shell";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Work } from "@/components/work";
import { Connect } from "@/components/connect";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <DotGrid />
      <Shell />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Connect />
        <Footer />
      </main>
      <CrtOverlay />
      <BootScreen />
    </>
  );
}
