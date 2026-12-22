import { ThreadProgress } from "@/components/motion/ThreadProgress";
import { Clarity } from "@/components/sections/landing/Clarity";
import { Demand } from "@/components/sections/landing/Demand";
import { FinalCta } from "@/components/sections/landing/FinalCta";
import { Footer } from "@/components/sections/landing/Footer";
import { Hero } from "@/components/sections/landing/Hero";
import { Oversight } from "@/components/sections/landing/Oversight";
import { Roles } from "@/components/sections/landing/Roles";
import { Safety } from "@/components/sections/landing/Safety";
import { Stories } from "@/components/sections/landing/Stories";
import { VolunteerDispatch } from "@/components/sections/landing/VolunteerDispatch";
import { Workflow } from "@/components/sections/landing/Workflow";

export default function Home() {
  return (
    <>
      <ThreadProgress />
      <main
        id="main-content"
        className="flex flex-1 flex-col bg-surface text-ink"
      >
        <Hero />
        <Demand />
        <Workflow />
        <Clarity />
        <VolunteerDispatch />
        <Oversight />
        <Stories />
        <Safety />
        <Roles />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
