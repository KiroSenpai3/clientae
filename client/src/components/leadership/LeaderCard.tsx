import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

interface LeaderCardProps {
  name: string;
  role: string;
  description: string;
}

export function LeaderCard({ name, role, description }: LeaderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row gap-8 items-start bg-white p-8 rounded-2xl shadow-sm border border-border hover:border-primary/20 transition-colors"
    >
      <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-xl bg-gray-200 overflow-hidden">
        {/* Placeholder for headshot */}
        <div className="w-full h-full bg-secondary flex items-center justify-center text-primary font-bold text-3xl">
          {name.charAt(0)}
        </div>
      </div>
      
      <div className="flex-grow">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
          <div>
            <h3 className="text-2xl font-bold font-display text-foreground">{name}</h3>
            <span className="text-primary font-medium">{role}</span>
          </div>
          <button className="text-gray-400 hover:text-[#0077b5] transition-colors">
            <Linkedin size={24} />
          </button>
        </div>
        
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
