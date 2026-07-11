import { Navbar } from "@/components/site/navbar";
import { Hero } from "@/components/site/hero";
import { About } from "@/components/site/about";
import { Experience } from "@/components/site/experience";
import { Cuts } from "@/components/site/cuts";
import { QuoteBanner } from "@/components/site/quote-banner";
import { MarketTable } from "@/components/site/market-table";
import { Gallery } from "@/components/site/gallery";
import { Pricing } from "@/components/site/pricing";
import { Testimonials } from "@/components/site/testimonials";
import { Reservations } from "@/components/site/reservations";
import { Location } from "@/components/site/location";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Cuts />
        <QuoteBanner />
        <MarketTable />
        <Gallery />
        <Pricing />
        <Testimonials />
        <Reservations />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
