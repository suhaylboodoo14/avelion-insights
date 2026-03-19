import { Navbar } from "@/components/marketing/navbar";
import { Hero } from "@/components/marketing/hero";
import { SectorStrip } from "@/components/marketing/sector-strip";
import { Pipeline } from "@/components/marketing/pipeline";
import { Features } from "@/components/marketing/features";
import { Comparison } from "@/components/marketing/comparison";
import { Pricing } from "@/components/marketing/pricing";
import { Footer } from "@/components/marketing/footer";

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectorStrip />
        <Pipeline />
        <Features />
        <Comparison />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
