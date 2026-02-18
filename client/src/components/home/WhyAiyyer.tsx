import { motion } from "framer-motion";
import { Map, Train, Factory, Award } from "lucide-react";

export function WhyAiyyer() {
  const stats = [
    {
      icon: <Map className="w-8 h-8" />,
      title: "Pan-India Presence",
      desc: "Operations across 12+ states"
    },
    {
      icon: <Train className="w-8 h-8" />,
      title: "Key Clients",
      desc: "Trusted by Municipal Corps & Railways"
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Infrastructure",
      desc: "Multiple high-capacity processing plants"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Experience",
      desc: "Over a decade of industry leadership"
    }
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="container-width">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/20">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-6 pt-8 md:pt-0 text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 mb-6">
                {stat.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 font-display">{stat.title}</h3>
              <p className="text-white/70">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
