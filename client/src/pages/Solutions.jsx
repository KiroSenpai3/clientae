import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { SolutionCard } from "@/components/solutions/SolutionCard";
import { Hammer } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

export default function Solutions() {
  const { data: solutions, isLoading } = useQuery({
    queryKey: ["/api/solutions"],
  });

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
            {isLoading ? (
              <div className="flex justify-center"><Hammer className="animate-spin" /></div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {solutions?.map((item, i) => (
                  <SolutionCard 
                    key={item._id} 
                    title={item.title}
                    description={item.description}
                    icon={<Hammer size={32} />} 
                    delay={i * 0.05} 
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
