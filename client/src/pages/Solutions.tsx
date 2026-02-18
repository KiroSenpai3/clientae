import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { Hammer, Trash2, Recycle, MonitorSmartphone, FlaskConical, Truck, Leaf, Factory } from "lucide-react";

export default function Solutions() {
  const solutions = [
    {
      title: "Construction & Demolition",
      description: "Our flagship service involves processing concrete, bricks, and masonry into recycled aggregates (RA) and manufactured sand, suitable for new construction projects.",
      icon: <Hammer size={32} />
    },
    {
      title: "Integrated Solid Waste",
      description: "End-to-end management of municipal solid waste including collection, segregation, composting of organic waste, and recycling of dry waste.",
      icon: <Trash2 size={32} />
    },
    {
      title: "Plastic Recycling",
      description: "State-of-the-art polymer processing facilities that convert post-consumer plastic waste into high-grade granules for manufacturing.",
      icon: <Recycle size={32} />
    },
    {
      title: "E-Waste Management",
      description: "Authorized dismantling and recycling of electronic waste, ensuring data security and recovery of precious metals like gold, silver, and copper.",
      icon: <MonitorSmartphone size={32} />
    },
    {
      title: "Biomedical Waste",
      description: "Specialized incineration and autoclaving services for healthcare facilities to safely dispose of infectious and hazardous medical waste.",
      icon: <FlaskConical size={32} />
    },
    {
      title: "Industrial Sludge",
      description: "Treatment and stabilization of hazardous industrial sludge, ensuring safe disposal in engineered landfills designed to prevent leaching.",
      icon: <Factory size={32} />
    },
    {
      title: "Logistics & Collection",
      description: "A robust fleet of GPS-enabled vehicles ensuring timely collection and transportation of waste from generation points to processing centers.",
      icon: <Truck size={32} />
    },
    {
      title: "Consultancy Services",
      description: "Expert advisory for municipalities and corporations on waste audits, compliance, and setting up decentralized waste management systems.",
      icon: <Leaf size={32} />
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-secondary/30 py-20">
          <div className="container-width">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-center">Our Solutions</h1>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg">
              Comprehensive environmental services tailored for the complex needs of modern infrastructure and urbanization.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {solutions.map((item, i) => (
                <SolutionCard key={i} {...item} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
