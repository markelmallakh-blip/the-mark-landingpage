import { About } from "@/components/About";
import { Booking } from "@/components/Booking";
import { CustomCursor } from "@/components/CustomCursor";
import { Feedback } from "@/components/Feedback";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Values } from "@/components/Values";

export default function Home() {
  return (
    <MotionProvider>
      <CustomCursor />
      <Navbar />
      <main id="main" className="grain">
        <Hero />
        <About />
        <Services />
        <Feedback />
        <Projects />
        <Values />
        <Booking />
      </main>
      <Footer />
    </MotionProvider>
  );
}
