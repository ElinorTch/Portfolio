import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import TechBanner from "./components/TechBanner";
import Tools from "./components/Tools";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-300 px-8">
          <Hero />
        </div>
        <TechBanner />
        <div className="mx-auto w-full max-w-300 px-8">
          <About />
          <Tools />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
