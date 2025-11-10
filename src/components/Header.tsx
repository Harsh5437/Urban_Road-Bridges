import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">U</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">UrbanBuild™</h1>
              <p className="text-xs text-muted-foreground">Roads & Bridges</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection("services")} className="text-foreground hover:text-primary transition-colors font-medium">Services</button>
            <button onClick={() => scrollToSection("projects")} className="text-foreground hover:text-primary transition-colors font-medium">Projects</button>
            <button onClick={() => scrollToSection("innovation")} className="text-foreground hover:text-primary transition-colors font-medium">Innovation</button>
            <button onClick={() => scrollToSection("team")} className="text-foreground hover:text-primary transition-colors font-medium">Team</button>
            <button onClick={() => scrollToSection("gallery")} className="text-foreground hover:text-primary transition-colors font-medium">Gallery</button>
            
          </nav>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden py-4 space-y-3 border-t border-border">
            <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection("about")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Services</button>
            <button onClick={() => scrollToSection("projects")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Projects</button>
            <button onClick={() => scrollToSection("innovation")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Innovation</button>
            <button onClick={() => scrollToSection("team")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Team</button>
            <button onClick={() => scrollToSection("gallery")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors font-medium">Gallery</button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
