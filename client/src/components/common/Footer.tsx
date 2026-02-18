import { Link } from "wouter";
import { Leaf, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-white pt-20 pb-10">
      <div className="container-width">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg text-white">
                <Leaf size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl leading-none tracking-tight">AIYYER</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Environment</span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              Sustainable waste management solutions for large-scale infrastructure projects. Building a cleaner future for India.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Solutions", href: "/solutions" },
                { label: "Projects", href: "/projects" },
                { label: "Clients", href: "/clients" },
                { label: "Leadership", href: "/leadership" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-gray-400 hover:text-primary transition-colors flex items-center gap-2 group">
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>C&D Waste Management</li>
              <li>Solid Waste Management</li>
              <li>Plastic Recycling</li>
              <li>E-Waste Processing</li>
              <li>Biomedical Waste</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-primary shrink-0 mt-1" size={18} />
                <span className="text-sm">Corporate Office, Mumbai,<br/>Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-primary shrink-0" size={18} />
                <span className="text-sm">+91 22 1234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-primary shrink-0" size={18} />
                <span className="text-sm">info@aiyyer.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aiyyer Environment Resource Management Pvt. Ltd.</p>
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
            <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
