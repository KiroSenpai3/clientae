import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { LeaderCard } from "@/components/leadership/LeaderCard";
import { SectionTitle } from "@/components/common/SectionTitle";

export default function Leadership() {
  const leaders = [
    {
      name: "Rajesh Aiyyer",
      role: "Managing Director",
      description: "With over 25 years of experience in civil engineering and environmental management, Rajesh leads the company's strategic vision. He has spearheaded major infrastructure projects across India and is a recognized voice in sustainable development policy."
    },
    {
      name: "Dr. Anita Sharma",
      role: "Chief Technical Officer",
      description: "Dr. Sharma holds a Ph.D. in Environmental Science and oversees all technical operations. Her expertise in waste-to-energy technologies has been pivotal in establishing our state-of-the-art processing facilities."
    },
    {
      name: "Vikram Malhotra",
      role: "Director of Operations",
      description: "Vikram ensures operational excellence across all our plants. His background in logistics and supply chain management ensures that our waste collection and processing networks run with maximum efficiency."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-primary text-white py-20">
          <div className="container-width">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Leadership</h1>
            <p className="text-xl text-white/80">Guided by experience, driven by innovation.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <SectionTitle title="Meet Our Team" subtitle="Executive Board" />
            <div className="space-y-8">
              {leaders.map((leader, i) => (
                <LeaderCard key={i} {...leader} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
