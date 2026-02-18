import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { SectionTitle } from "@/components/common/SectionTitle";
import { Target, Lightbulb, Leaf } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-primary py-20 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="container-width relative z-10">
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">About Us</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Driving environmental stewardship through innovative waste management practices since 2012.
            </p>
          </div>
        </section>

        {/* Overview */}
        <section className="section-padding">
          <div className="container-width">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <SectionTitle title="Who We Are" subtitle="Overview" centered={false} />
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Aiyyer Environment Resource Management Pvt. Ltd. is a premier environmental engineering firm dedicated to sustainable development. We bridge the gap between rapid infrastructure growth and ecological preservation.
                  </p>
                  <p>
                    Our journey began with a simple belief: waste is a resource in the wrong place. Through our state-of-the-art facilities and expert team, we've processed millions of tons of waste, diverting it from landfills and returning it to the economy as valuable raw materials.
                  </p>
                </div>
              </div>
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                 {/* <!-- team meeting engineering plans --> */}
                 <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
                  alt="Our Team" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="section-padding bg-secondary/30">
          <div className="container-width">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Target className="w-12 h-12 text-primary" />,
                  title: "Our Mission",
                  desc: "To provide world-class, sustainable waste management solutions that minimize environmental impact while maximizing resource recovery."
                },
                {
                  icon: <Lightbulb className="w-12 h-12 text-primary" />,
                  title: "Our Vision",
                  desc: "To be the global benchmark in environmental resource management, creating a circular economy where nothing goes to waste."
                },
                {
                  icon: <Leaf className="w-12 h-12 text-primary" />,
                  title: "Core Values",
                  desc: "Integrity, Innovation, Sustainability, and Safety drive every decision we make and every project we undertake."
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-border"
                >
                  <div className="mb-6 bg-secondary/50 w-20 h-20 rounded-full flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold font-display mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
