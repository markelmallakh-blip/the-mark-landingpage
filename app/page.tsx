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
import { TravelingDot } from "@/components/TravelingDot";
import { Values } from "@/components/Values";

export default function Home() {
  return (
    <MotionProvider>
      <TravelingDot />
      <Navbar />
      <main id="main">
        <Hero />
        <Insights />
        <Marquee />
        <About />
        <Services />
        <Feedback />
        <Projects />
        <Values />
        <Compare />
        <Booking />
      </main>
      <Footer />
    </MotionProvider>
  );
}
