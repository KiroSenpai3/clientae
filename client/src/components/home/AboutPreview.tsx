import { Link } from "wouter";
import { Button } from "../common/Button";
import { SectionTitle } from "../common/SectionTitle";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function AboutPreview() {
  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Unsplash: Professional corporate team or clean industrial facility */}
            {/* <!-- clean industrial recycling facility interior --> */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Facility" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="text-white font-display font-bold text-2xl">10+ Years of Excellence</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SectionTitle 
              title="Pioneering Waste Management" 
              subtitle="About Aiyyer" 
              centered={false} 
            />
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Aiyyer Environment Resource Management Pvt. Ltd. stands at the forefront of India's green revolution. We specialize in transforming waste into resources, ensuring that large-scale infrastructure projects maintain the highest environmental standards.
            </p>
            
            <ul className="space-y-4 mb-10">
              {[
                "ISO Certified Processes",
                "Advanced Recycling Technology",
                "Pan-India Operations Network"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-medium text-foreground">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/about">
              <Button variant="outline">Learn More About Us</Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
