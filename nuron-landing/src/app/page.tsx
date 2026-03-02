import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import DetailedFeatures from "@/components/sections/DetailedFeatures";
import FeaturesGrid from "@/components/sections/FeaturesGrid";
import ComparisonSection from "@/components/sections/ComparisonSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/sections/Footer";

/**
 * OdontoFlow Landing Page
 *
 * Section order (matching analyzed wireframe):
 * 1. Navbar            — Fixed top, glass effect
 * 2. Hero              — Headline + CTA + trust bar + illustration
 * 3. Detailed Features — 3 alternating text/image blocks
 * 4. Features Grid     — 6-card capabilities grid
 * 5. Stats             — 3 big metrics
 * 6. Comparison        — vs competitors table
 * 7. Benefits          — 6-card "Why choose" grid
 * 8. Testimonials      — 3 quote cards
 * 9. FAQ               — 7-item accordion
 * 10. Contact          — Form section
 * 11. CTA              — Final conversion block
 * 12. Footer           — Links, newsletter, contact info
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <DetailedFeatures />
        <FeaturesGrid />
        <ComparisonSection />
        <BenefitsSection />
        <FAQSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
