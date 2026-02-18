import { SectionTitle } from "../common/SectionTitle";
import { SolutionCard } from "../solutions/SolutionCard";
import { Truck, Trash2, Recycle, MonitorSmartphone, FlaskConical, Hammer } from "lucide-react";
import { Button } from "../common/Button";
import { Link } from "wouter";

export function ServicesPreview() {
  const services = [
    {
      title: "C&D Waste",
      description: "Comprehensive processing and recycling of construction and demolition debris into usable aggregates.",
      icon: <Hammer size={28} />
    },
    {
      title: "Solid Waste",
      description: "Integrated municipal solid waste management systems ensuring zero-landfill compliance.",
      icon: <Trash2 size={28} />
    },
    {
      title: "Plastic Recycling",
      description: "Advanced polymer sorting and processing to create high-quality recycled plastic granules.",
      icon: <Recycle size={28} />
    },
    {
      title: "E-Waste",
      description: "Secure and eco-friendly dismantling of electronic assets aimed at recovering precious metals.",
      icon: <MonitorSmartphone size={28} />
    },
    {
      title: "Biomedical",
      description: "Safe handling, treatment, and disposal of sensitive biomedical waste ensuring total compliance.",
      icon: <FlaskConical size={28} />
    },
    {
      title: "Metal & Glass",
      description: "Efficient recovery and processing of ferrous/non-ferrous metals and glass materials.",
      icon: <Truck size={28} />
    }
  ];

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-width">
        <SectionTitle 
          title="Our Core Capabilities" 
          subtitle="Integrated Solutions"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <SolutionCard 
              key={index}
              {...service}
              delay={index * 0.1}
            />
          ))}
        </div>

        <div className="text-center">
          <Link href="/solutions">
            <Button size="lg">View All Solutions</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
