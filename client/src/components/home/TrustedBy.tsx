import { SectionTitle } from "../common/SectionTitle";

export function TrustedBy() {
  return (
    <section className="py-20 bg-white border-t border-border">
      <div className="container-width">
        <SectionTitle 
          title="Trusted Partners" 
          subtitle="Our Clients"
          centered
        />
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Logo Placeholders - In production, replace with real SVGs */}
          <div className="text-2xl font-bold font-display flex items-center gap-2">
            <span className="w-12 h-12 bg-gray-200 rounded-full block"></span>
            Indian Railways
          </div>
          <div className="text-2xl font-bold font-display flex items-center gap-2">
            <span className="w-12 h-12 bg-gray-200 rounded-full block"></span>
            Municipal Corp
          </div>
          <div className="text-2xl font-bold font-display flex items-center gap-2">
            <span className="w-12 h-12 bg-gray-200 rounded-full block"></span>
            Smart City Ltd
          </div>
          <div className="text-2xl font-bold font-display flex items-center gap-2">
            <span className="w-12 h-12 bg-gray-200 rounded-full block"></span>
            Urban Dev Authority
          </div>
        </div>
      </div>
    </section>
  );
}
