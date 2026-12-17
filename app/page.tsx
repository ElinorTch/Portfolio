import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import TechBanner from "./components/TechBanner";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-300 px-8">
          <Hero />
        </div>
        <TechBanner />
      </main>
    </div>
  );
}
