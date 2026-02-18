import { motion } from "framer-motion";
import { MapPin, Building2 } from "lucide-react";

interface ProjectCardProps {
  type: string;
  location: string;
  client: string;
  image?: string;
}

export function ProjectCard({ type, location, client, image }: ProjectCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border group"
    >
      <div className="h-48 overflow-hidden bg-gray-100">
        {image ? (
          <img src={image} alt={type} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-secondary/30 text-muted-foreground">
            Project Image
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-bold font-display text-foreground mb-4 line-clamp-2">
          {type}
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin size={16} className="text-primary" />
            {location}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 size={16} className="text-primary" />
            {client}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
