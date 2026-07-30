import { motion } from "framer-motion";
import { Home } from "lucide-react";
import FadeIn from "./FadeIn";
import SectionHeading from "./SectionHeading";

export default function Units({ unitTypes, setSelectedCategory }) {
  return (
    <section id="units" className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          subtitle="The Units"
          title="Premium Collection"
        />
        
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {unitTypes.map((category, idx) => (
            <div
              key={category.category}
              className={idx === 2 ? "md:col-span-2 md:flex md:justify-center" : ""}
            >
              <FadeIn delay={idx * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`group relative bg-white/[0.02] border border-white/10 rounded-[40px] p-10 text-center cursor-pointer hover:border-blue-500/40 hover:bg-blue-500/[0.02] transition-all duration-500 ${idx === 2 ? "md:w-[48%]" : ""}`}
                >
                  <div className="mb-8 flex justify-center">
                    <div className="w-20 h-20 rounded-full bg-blue-500/5 border border-blue-500/10 flex items-center justify-center group-hover:scale-110 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-all duration-500">
                      <Home size={32} className="text-blue-500" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-light text-white tracking-[0.25em] uppercase mb-8">
                    {category.category}
                  </h3>
                  <div className="flex flex-col items-center gap-4">
                    <div className="h-px w-12 bg-blue-500/30 group-hover:w-20 transition-all duration-500" />
                    <button className="px-8 py-3.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] uppercase tracking-[0.3em] font-bold text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      Explore Plans
                    </button>
                  </div>
                </motion.div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
