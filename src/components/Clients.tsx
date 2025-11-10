import { Building2 } from "lucide-react";

const Clients = () => {
  const clients = [
    "NHAI (National Highways Authority of India)",
    "PWD (Public Works Department)",
    "Smart City Projects",
    "Airport Authorities of India"
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Trusted by Leading Infrastructure Authorities
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[120px]"
            >
              <Building2 className="w-8 h-8 text-primary mb-2" />
              <p className="text-sm font-semibold text-card-foreground">{client}</p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <blockquote className="text-xl italic text-muted-foreground">
            "Partnerships built on trust, performance, and shared vision for progress."
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Clients;
