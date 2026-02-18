import { useQuery } from "@tanstack/react-query";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Hammer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function ServicesPreview() {
  const { data: solutions, isLoading } = useQuery({
    queryKey: ["/api/solutions"],
  });

  // Take only first 6 for preview
  const previewSolutions = solutions?.slice(0, 6);

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container-width">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <SectionTitle
              title="Comprehensive Waste Management"
              subtitle="Our Expertise"
              align="left"
            />
          </div>
          <Link href="/solutions">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              View All Solutions
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20"><Hammer className="animate-spin h-10 w-10 text-primary" /></div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {previewSolutions?.map((service, i) => (
              <SolutionCard 
                key={service._id} 
                title={service.title}
                description={service.description}
                icon={<Hammer size={32} />}
                delay={i * 0.1} 
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
