import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionTitle } from "@/components/common/SectionTitle";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["/api/projects"],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-primary text-white py-20">
          <div className="container-width">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Our Projects</h1>
            <p className="text-xl text-white/80">Delivering impact at scale across the nation.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <SectionTitle title="Featured Case Studies" subtitle="Portfolio" />
            {isLoading ? (
              <div className="flex justify-center"><Loader2 className="animate-spin" /></div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects?.map((project) => (
                  <ProjectCard 
                    key={project._id} 
                    type={project.projectType}
                    location={project.location}
                    client={project.client}
                    image="https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=2009&auto=format&fit=crop"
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
