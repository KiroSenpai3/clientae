import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionTitle } from "@/components/common/SectionTitle";

export default function Projects() {
  const projects = [
    {
      type: "C&D Waste Management Facility",
      location: "Gurugram, Haryana",
      client: "Municipal Corporation of Gurugram",
      image: "https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=2009&auto=format&fit=crop"
    },
    {
      type: "Plastic Waste to Fuel Plant",
      location: "Pune, Maharashtra",
      client: "Indian Railways",
      image: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?q=80&w=2073&auto=format&fit=crop"
    },
    {
      type: "Integrated Landfill Management",
      location: "Indore, Madhya Pradesh",
      client: "Indore Smart City",
      image: "https://images.unsplash.com/photo-1530587191326-6f4be5525e93?q=80&w=2070&auto=format&fit=crop"
    },
    {
      type: "Bio-Methanation Plant",
      location: "Bangalore, Karnataka",
      client: "BBMP",
      image: "https://images.unsplash.com/photo-1526951521990-620dc14c214b?q=80&w=1974&auto=format&fit=crop"
    },
    {
      type: "E-Waste Dismantling Unit",
      location: "Noida, Uttar Pradesh",
      client: "Private Sector Consortium",
      image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1974&auto=format&fit=crop"
    },
    {
      type: "Hazardous Waste Treatment",
      location: "Dahej, Gujarat",
      client: "GIDC",
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop"
    }
  ];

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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <ProjectCard key={i} {...project} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
