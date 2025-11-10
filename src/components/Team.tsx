import { User } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Er. G.K. Sahu",
      role: "Chief Project Coordinator (Bridge)",
      description: "35+ years of expertise in bridge design, instrumentation, and PMC for major infrastructure projects across India.35+ years of expertise in bridge design, instrumentation, and PMC for major infrastructure projects across India."
    },
    {
      name: "Er. Binod Kumar",
      role: "Chief Project Coordinator (Highway)",
      description: "Specialist in rigid pavement, PQC technology, and comprehensive airport & highway instrumentation systems."
    },
    {
      name: "Er. S. K. Singh",
      role: "Associate Road Safety Audit Engineer",
      description: "35+ years in highway engineering and construction management Specializes in Road Safety Audits and accident analysis Knowledgeable in pavement design Skilled in project planning, cost control, and QA/QC"
    },
    {
      name: "Er. Siddhant Raj",
      role: "Manager HQ/Highway Engineer",
      description: "Skilled in highway design, bituminous pavement construction, surveying, and road safety. Experienced with ATCC technology for traffic analysis. Proficient in construction materials, site management, and software including AutoCAD,IIT Pave, KGP Backcalculation ,MS Excel, Word, and PowerPoint for design, analysis, and reporting."
    },
     {
      name: "Er. Ankit Mehra",
      role: "Surveyor",
      description: "Skilled with modern survey instruments Proficient in survey drawings and maps Expert in AutoCAD for layout plans Knowledgeable in site marking and leveling Experienced in data integration Strong communicator and team player"
    }

  ];

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meet the Minds Behind the Structures
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Led by industry veterans with decades of combined experience in infrastructure development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {teamMembers.map((member, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-[var(--card-shadow-hover)]"
            >
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-card-foreground mb-1">{member.name}</h3>
                  <p className="text-sm font-semibold text-primary mb-3">{member.role}</p>
                  <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
