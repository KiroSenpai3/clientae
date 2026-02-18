import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SectionTitle } from "@/components/common/SectionTitle";

export default function Clients() {
  // Generates placeholder grid items
  const clients = Array.from({ length: 12 }).map((_, i) => ({
    name: `Client ${i + 1}`,
    category: i % 2 === 0 ? "Government" : "Private Sector"
  }));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="bg-secondary/30 py-20">
          <div className="container-width text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Clients</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We are proud to serve some of the most respected names in the public and private sectors.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-width">
            <SectionTitle title="Trusted By Industry Leaders" centered />
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {clients.map((client, i) => (
                <div 
                  key={i} 
                  className="bg-white p-8 rounded-xl border border-border hover:border-primary/50 transition-colors flex flex-col items-center justify-center text-center aspect-square group"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-full mb-4 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                    <span className="font-bold text-gray-400 group-hover:text-primary">LOGO</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{client.name}</h3>
                  <span className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{client.category}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
