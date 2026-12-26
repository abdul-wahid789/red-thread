import { Suspense } from "react";
import { Hero } from "@/components/hero";
import { AiChatWidget } from "@/components/ai/AiChatWidget";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";
import { ClearProcessSection } from "@/components/sections/clear-process/ClearProcessSection";
import { CommunityFundingSection } from "@/components/sections/community-funding/CommunityFundingSection";
import { ContactSection } from "@/components/sections/contact/ContactSection";
import { EligibilitySection } from "@/components/sections/eligibility/EligibilitySection";
import { HowItWorksSection } from "@/components/sections/how-it-works/HowItWorksSection";
import { ReadyToJoinSection } from "@/components/sections/ready-to-join/ReadyToJoinSection";
import { SafetyProtocolSection } from "@/components/sections/safety-protocol/SafetyProtocolSection";
import { StatusSection } from "@/components/sections/status/StatusSection";
import { TestimonialCarouselSection } from "@/components/sections/testimonials/TestimonialCarouselSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <StatusSection />
        <HowItWorksSection />
        <SafetyProtocolSection />
        <ClearProcessSection />
        <TestimonialCarouselSection />
        <EligibilitySection />
        <CommunityFundingSection />
        <ContactSection />
        <ReadyToJoinSection />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <AiChatWidget />
      </Suspense>
    </div>
  );
}
