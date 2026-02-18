import { Button } from "../common/Button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center bg-[#0a1f18] overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1f18] via-[#0a1f18]/90 to-transparent z-10" />
        {/* Unsplash: Modern sustainable city or nature/tech blend */}
        {/* <!-- scenic nature technology landscape --> */}
        <img 
          src="https://images.unsplash.com/photo-1518005052357-e98719635d39?q=80&w=2070&auto=format&fit=crop" 
          alt="Sustainable Future" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="container-width relative z-20 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold text-sm mb-6">
              Leading Environmental Solutions
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6">
              Building a <span className="text-primary-foreground">Sustainable</span> Future for Infrastructure
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              Aiyyer Environment Resource Management provides cutting-edge waste management solutions for large-scale infrastructure projects across India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/solutions">
                <Button size="lg" className="w-full sm:w-auto">
                  Our Solutions
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 hover:border-white w-full sm:w-auto group">
                  Contact Us
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
