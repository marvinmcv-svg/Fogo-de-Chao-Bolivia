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
import { VideoShowcaseSection } from "@/components/site/video-showcase";
import { InstagramFeed } from "@/components/site/instagram-feed";
import { Reservations } from "@/components/site/reservations";
import { Location } from "@/components/site/location";
import { Footer } from "@/components/site/footer";
import { getPublicSiteData } from "@/lib/content";

// Revalidate every 60s so admin edits appear on the public site quickly.
export const revalidate = 60;

export default async function Home() {
  const data = await getPublicSiteData();

  return (
    <div className="relative min-h-screen flex flex-col bg-background">
      <Navbar settings={data.settings} />
      <main className="flex-1">
        <Hero settings={data.settings} />
        <About settings={data.settings} />
        <Experience />
        <Cuts cuts={data.cuts} />
        <QuoteBanner />
        <VideoShowcaseSection videos={data.videos} />
        <MarketTable />
        <InstagramFeed />
        <Gallery items={data.gallery} />
        <Pricing tiers={data.pricing} />
        <Testimonials testimonials={data.testimonials} settings={data.settings} />
        <Reservations settings={data.settings} />
        <Location settings={data.settings} />
      </main>
      <Footer settings={data.settings} />
    </div>
  );
}
