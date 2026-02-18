import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { Hero } from "@/components/home/Hero";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyAiyyer } from "@/components/home/WhyAiyyer";
import { TrustedBy } from "@/components/home/TrustedBy";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <AboutPreview />
        <ServicesPreview />
        <WhyAiyyer />
        <TrustedBy />
      </main>
      <Footer />
    </div>
  );
}
