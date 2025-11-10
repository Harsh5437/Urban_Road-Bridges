import { Cpu, Radar, FlaskConical, Recycle } from "lucide-react";

const Innovation = () => {
  const innovations = [
    {
      icon: Cpu,
      title: "GIS-Based Technology",
      description: "Implemented GIS technology for precise mapping, real-time monitoring, and efficient project management."
    },
    {
      icon: Radar,
      title: "Smart Bridge Sensors",
      description: "Real-time structural health monitoring using IoT sensors for predictive maintenance and safety assurance."
    },
    {
      icon: FlaskConical,
      title: "Geotechnical Analysis",
      description: "Advanced soil and foundation analysis ensuring structural stability in challenging terrain conditions."
    },
    {
      icon: Recycle,
      title: "Sustainable Materials",
      description: "Integration of polymer-modified bitumen and recycled materials for environmentally responsible construction."
    }
  ];

  return (
    <section id="innovation" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Innovation That Strengthens Every Structure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leveraging cutting-edge technology and research to deliver future-ready Designs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {innovations.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="bg-card p-6 rounded-lg border border-border hover:border-secondary transition-all duration-300 hover:shadow-[var(--card-shadow-hover)] text-center group"
              >
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary transition-colors duration-300">
                  <Icon className="w-8 h-8 text-secondary group-hover:text-secondary-foreground transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Innovation;
