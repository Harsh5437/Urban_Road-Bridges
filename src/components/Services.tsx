import { Ruler, Hammer, Construction, Microscope, ClipboardCheck } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const Services = () => {
  const services = [
    {
      icon: Ruler,
      title: "Highway Planning & Design",
      description: "Comprehensive planning and engineering design for highways and expressways with focus on safety and efficiency."
    },
    {
      icon: Construction,
      title: "Bridge Engineering",
      description: "Design  of cable-stayed bridges, box girders, and culverts using advanced structural analysis."
    },
    {
      icon: Hammer,
      title: "Pavement Technology",
      description: "Expertise in rigid and flexible pavement design, PQC, and innovative surfacing solutions."
    },
    {
      icon: Microscope,
      title: "Quality Control & Testing",
      description: "Rigorous testing protocols and instrumentation to ensure structural integrity and compliance."
    },
    {
      icon: ClipboardCheck,
      title: "Project Management & Supervision",
      description: "End-to-end PMC services ensuring projects are delivered on time, within budget, and to specification."
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <AnimatedSection animation="fade-in">
          <div className="text-center mb-16">
            <div className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-2 rounded-full mb-4">
              Our Services
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              End-to-End Infrastructure Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive services covering every aspect of road and bridge infrastructure development
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection animation="slide-up">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="group relative bg-card p-8 rounded-2xl border border-border hover:border-secondary transition-all duration-500 hover:shadow-[var(--card-shadow-hover)] hover:-translate-y-2 overflow-hidden"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/70 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-secondary/30">
                      <Icon className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-secondary transition-colors duration-300">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;
