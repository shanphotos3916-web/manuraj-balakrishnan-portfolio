import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutExperience } from "@/components/AboutExperience";
import { Leadership } from "@/components/Leadership";
import { Brands } from "@/components/Brands";
import { SelectedWork } from "@/components/SelectedWork";
import { Skills } from "@/components/Skills";
import { Awards } from "@/components/Awards";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content">
        <Hero />
        <AboutExperience />
        <Brands />
        <Leadership />
        <SelectedWork />
        <Skills />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
