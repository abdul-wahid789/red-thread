import { ThreadProgress } from "@/components/motion/ThreadProgress";
import { Contact } from "@/components/sections/landing/Contact";
import { Eligibility } from "@/components/sections/landing/Eligibility";
import { Footer } from "@/components/sections/landing/Footer";
import { Hero } from "@/components/sections/landing/Hero";
import { PendingBoard } from "@/components/sections/landing/PendingBoard";
import { Questions } from "@/components/sections/landing/Questions";
import { Steps } from "@/components/sections/landing/Steps";

export default function Home() {
  return (
    <>
      <ThreadProgress />
      <main
        id="main-content"
        className="flex flex-1 flex-col bg-surface text-ink"
      >
        <Hero />
        <Eligibility />
        <Steps />
        <PendingBoard />
        <Questions />
        {/* <Contact /> */}
      </main>
      <Footer />
    </>
  );
}
