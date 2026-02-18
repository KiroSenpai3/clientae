import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { LeaderCard } from "@/components/leadership/LeaderCard";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export default function Leadership() {
  const { data: leadership, isLoading } = useQuery({
    queryKey: ["/api/leadership"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-primary/5 py-20">
          <div className="container-width">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-center text-primary">Our Leadership</h1>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg">
              Driving innovation in environmental engineering through decades of combined expertise and a shared vision for a cleaner planet.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <SectionTitle title="The Visionaries Behind Aiyyer" subtitle="Executive Team" />
            
            {isLoading ? (
              <div className="flex justify-center py-20"><Loader2 className="animate-spin h-10 w-10 text-primary" /></div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mt-12">
                {leadership?.map((leader, i) => (
                  <LeaderCard 
                    key={leader._id} 
                    name={leader.name}
                    role={leader.role}
                    bio={leader.bio}
                    image="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
                    delay={i * 0.1} 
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
