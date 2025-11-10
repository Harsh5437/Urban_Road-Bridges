import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Innovation from "@/components/Innovation";
import Team from "@/components/Team";
import Gallery from "@/components/Gallery";
import Clients from "@/components/Clients";

import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Innovation />
        <Team />
        <Gallery />
        <Clients />
        
      </main>
      <Footer />
    </div>
  );
};

export default Index;
