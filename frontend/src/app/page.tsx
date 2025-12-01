import Header from "@/app/components/Header";
import HeroSection from "@/app/components/HeroSection";
import SyncSection from "@/app/components/SyncSection";
import ProfileSection from "@/app/components/ProfileSection";
import FeaturesSection from "@/app/components/FeaturesSection";
import DeveloperSection from "./components/DeveloperSection/DeveloperSection";
import { FAQSection } from "@/app/components/FAQSection/FAQSection";
import { faqData } from "@/app/data/faqData";
import { CTASection } from "@/app/components/CTASection/CTASection";
import { ctaData } from "@/app/data/ctaData";
import { Footer } from "@/app/components/FooterSection/Footer";
import { footerData } from "@/app/data/footerData";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <SyncSection />
      <ProfileSection />
      <FeaturesSection />
      <DeveloperSection />
      <FAQSection data={faqData} defaultOpenId="faq-1" />
      <CTASection data={ctaData} />
      <Footer data={footerData} />
    </main>
  );
}
