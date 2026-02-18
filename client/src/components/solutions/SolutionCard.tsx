import { motion } from "framer-motion";
import { ArrowRight, Divide } from "lucide-react";

interface SolutionCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay?: number;
}

export function SolutionCard({ title, description, icon, delay = 0 }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl border border-border hover:border-primary/20 transition-all duration-300 flex flex-col h-full"
    >
      <div className="mb-6 w-14 h-14 rounded-xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-display text-foreground mb-3 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
        {description}
      </p>
      <div className="flex items-center text-primary font-semibold text-sm group-hover:translate-x-2 transition-transform cursor-pointer">
        Learn more <ArrowRight size={16} className="ml-2" />
      </div>
    </motion.div>
  );
}
