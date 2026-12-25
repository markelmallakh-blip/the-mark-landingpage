import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { Compare } from "@/components/Compare";
import { Feedback } from "@/components/Feedback";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Insights } from "@/components/Insights";
import { Marquee } from "@/components/Marquee";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Values } from "@/components/Values";

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <Projects />
        <Insights />
        <Marquee />
        <Compare />
        <About />
        <Services />
        {/* Feedback holds still while Why us slides over it; the wrapper is
            what lets go of it again once Why us has passed. */}
        <div className="relative">
          <Feedback />
          <Values />
        </div>
        <Booking />
      </main>
      <Footer />
    </MotionProvider>
  );
}
