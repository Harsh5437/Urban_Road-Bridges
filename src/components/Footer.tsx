const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">U</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-card-foreground">UrbanBuild™</h3>
                <p className="text-xs text-muted-foreground">Roads & Bridges Division</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Engineering pathways for sustainable infrastructure.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection("about")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">About</button>
              <button onClick={() => scrollToSection("projects")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Projects</button>
              <button onClick={() => scrollToSection("services")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Services</button>
              <button onClick={() => scrollToSection("contact")} className="block text-sm text-muted-foreground hover:text-primary transition-colors">Contact</button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-card-foreground mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Dehradun, Uttarakhand, India</p>
              <p>rnb@urbanbuild.in</p>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 UrbanBuild™. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
