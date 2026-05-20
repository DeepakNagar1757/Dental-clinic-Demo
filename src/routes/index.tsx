import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "@/components/site/Loader";
import { CustomCursor } from "@/components/site/CustomCursor";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Stats } from "@/components/site/Stats";
import { Gallery } from "@/components/site/Gallery";
import { Team } from "@/components/site/Team";
import { Testimonials } from "@/components/site/Testimonials";
import { Pricing } from "@/components/site/Pricing";
import { Booking } from "@/components/site/Booking";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { DemoBanner } from "@/components/site/DemoBanner";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "PureSmile — Advanced Dental Care | Your Smile. Perfected." },
      { name: "description", content: "Where clinical precision meets five-star luxury. Cosmetic & general dentistry — veneers, whitening, Invisalign, implants. Book a complimentary consultation." },
      { property: "og:title", content: "PureSmile — Advanced Dental Care" },
      { property: "og:description", content: "Your Smile. Perfected. Premium cosmetic dentistry in a setting designed to feel nothing like a clinic." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Dentist",
        name: "PureSmile — Advanced Dental Care",
        description: "Premium cosmetic and general dentistry.",
        priceRange: "$$$",
        image: "/og.jpg",
      }),
    }],
  }),
});

function Index() {
  return (
    <main className="relative">
      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Stats />
      <Gallery />
      <Team />
      <Testimonials />
      <Pricing />
      <Booking />
      <Faq />
      <Footer />
      <DemoBanner />
    </main>
  );
}
