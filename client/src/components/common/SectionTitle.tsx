import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionTitle({ title, subtitle, centered = true, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : 'text-left'}`}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`inline-block mb-3 text-sm font-bold tracking-wider uppercase ${light ? 'text-white/80' : 'text-primary'}`}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`text-3xl md:text-4xl lg:text-5xl font-bold font-display leading-tight ${light ? 'text-white' : 'text-foreground'}`}
      >
        {title}
        <span className={`block h-1.5 w-24 mt-4 rounded-full ${centered ? 'mx-auto' : ''} ${light ? 'bg-white/30' : 'bg-primary'}`} />
      </motion.h2>
    </div>
  );
}
