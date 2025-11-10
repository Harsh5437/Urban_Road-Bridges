import { CheckCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  const capabilities = [
    "Highway & Expressway Design",
    "Bridge & Culvert Design",
    "Road Rehabilitation & Maintenance",
    "Smart Infrastructure Integration"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-secondary/5 to-transparent rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection animation="fade-in">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-primary/10 text-primary text-sm font-semibold px-4 py-2 rounded-full mb-4">
              About RnB Division
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Roads & Bridges (RnB)
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              UrbanBuild™ Roads & Bridges Division is at the forefront of infrastructure development, 
              specializing in the design, construction, and maintenance of highways, expressways, and bridges 
              that form the backbone of India's connectivity network. With decades of combined expertise and 
              cutting-edge technology, we deliver projects that stand the test of time.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slide-up">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {capabilities.map((capability, index) => (
              <div 
                key={index}
                className="group bg-gradient-to-br from-card to-card/50 backdrop-blur-sm p-8 rounded-xl border border-border hover:border-primary transition-all duration-500 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-glow rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/20">
                  <CheckCircle className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors duration-300">{capability}</h3>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default About;
