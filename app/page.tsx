import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PracticeAreas from "./components/PracticeAreas";
import WhyUs from "./components/WhyUs";
import Results from "./components/Results";
import Attorneys from "./components/Attorneys";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0f1e] overflow-x-hidden">
      <Navbar />
      <Hero />
      <PracticeAreas />
      <WhyUs />
      <Results />
      <Attorneys />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
