import { motion } from "framer-motion";
import FadeIn from "./FadeIn";

export default function Overview() {
  return (
    <section id="overview" className="py-32 px-6 max-w-7xl mx-auto space-y-16">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <FadeIn direction="right">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden group shadow-[0_0_60px_rgba(0,0,0,0.9)] border border-blue-500/15 bg-gradient-to-br from-blue-500/5 to-black">
            <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-transparent transition-colors duration-700" />
            <motion.img
              initial={{ scale: 1.05 }}
              whileHover={{ scale: 1.12 }}
              transition={{
                duration: 1.2,
                ease: [0.19, 0.51, 0.23, 0.99]
              }}
              src={`${import.meta.env.BASE_URL}hero.png`}
              alt="Binghatti Dusk Vision"
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>
        <div>
          <FadeIn delay={0.2}>
            <h2 className="text-4xl md:text-6xl font-extralight mb-8 leading-tight">
              <span className="font-semibold">Why</span>{" "}
              Bingatti Dusk
            </h2>
            <div className="space-y-6 text-gray-300 text-lg font-light leading-relaxed">
              <p>
                Binghatti Dusk&apos;s concept is based on the captivating changes of daylight, creating an exclusive community atmosphere that feels more like a boutique residence than a typical apartment building. The project represents a unique investment opportunity for anyone looking for a modern and stylish living space in a prime location.
              </p>
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-blue-500 text-white text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-blue-600 transition-all shadow-[0_0_24px_rgba(59,130,246,0.3)]"
              >
                Register Interest
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
