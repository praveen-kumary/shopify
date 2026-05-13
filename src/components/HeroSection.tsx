import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/hero-right.jpg";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section ref={ref} className="relative h-[92vh] min-h-[600px] overflow-hidden">
      {/* Split layout: Image left, Video right */}
      <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
        {/* Left — Image */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="relative overflow-hidden"
        >
          <motion.img
            style={{ y }}
            src={heroLeft}
            alt="Black evening gown from Robéne Collection"
            className="w-full h-[115%] object-cover object-top origin-top"
          />
        </motion.div>

        {/* Right — Video placeholder (using image as poster) */}
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.77, 0, 0.175, 1] }}
          className="relative overflow-hidden hidden md:block"
        >
          <motion.img
            style={{ y }}
            src={heroRight}
            alt="Robéne Collection SS26 video"
            className="w-full h-[115%] object-cover object-top origin-top"
          />
          {/* Video play indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/10 hover:bg-white/20 hover:border-white/50 transition-all duration-300 cursor-pointer">
              <Play size={18} className="text-white ml-0.5" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Frosted CTA bar at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.7 }}
        className="absolute bottom-0 left-0 right-0 z-10"
      >
        <div className="bg-background/60 backdrop-blur-xl border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 1.5 } }
                }}
                className="flex"
              >
                {"Collection SS26".split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 5 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                    }}
                    className="font-display text-sm tracking-[0.15em] uppercase text-foreground"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.div>
              <div className="hidden sm:block h-4 w-px bg-foreground/20" />
              <p className="hidden sm:block font-body text-xs text-foreground/60 tracking-wide">
                Luxury Evening & Bridal Couture
              </p>
            </div>
            <Link
              to="/collection"
              className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-body text-foreground hover:text-primary transition-colors"
            >
              Explore
              <ArrowDown size={14} className="animate-bounce" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
