import { motion } from "framer-motion";
import { useState } from "react";
import { Play, Pause } from "lucide-react";
import { spacing, typography, anim } from "@/lib/design";
import heroLeft from "@/assets/hero-left.jpg";

const CraftVideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className={`${spacing.section} ${spacing.contentX}`}>
      <div className={spacing.container}>
        <motion.div
          initial={anim.fadeUp.initial}
          whileInView={anim.fadeUp.whileInView}
          viewport={anim.viewport}
          transition={anim.transition}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-8 items-center"
        >
          {/* Text side */}
          <div className="md:col-span-1 lg:col-span-5 lg:pr-6">
            <p className={`${typography.overline} mb-3`}>Behind the seams</p>
            <h2 className={`${typography.h2} mb-6 leading-tight`}>Handcrafted in Detail</h2>
            <p className={`${typography.elegant} mb-10`}>
              Every Robéne gown begins as a sketch and transforms through weeks of meticulous 
              handwork — from draping and cutting to hand-stitched beading and final fitting. 
              Our atelier preserves the tradition of true European couture.
            </p>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={anim.viewport}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } }
              }}
              className="flex flex-col gap-6"
            >
              {[
                { step: "01", label: "Consultation & Design", desc: "Personal meeting to discuss vision and measurements" },
                { step: "02", label: "Pattern & Toile", desc: "Custom pattern drafted and fitted in muslin" },
                { step: "03", label: "Handcrafting", desc: "Weeks of detailed beading, embroidery & construction" },
                { step: "04", label: "Final Fitting", desc: "Perfect fit adjustments and finishing touches" },
              ].map((item) => (
                <motion.div 
                  key={item.step} 
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } }
                  }}
                  className="flex gap-5 items-start"
                >
                  <span className="font-display text-sm text-primary/40 font-semibold mt-0.5 w-6 flex-shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-display text-sm text-foreground font-medium tracking-wide">{item.label}</p>
                    <p className={`${typography.body} mt-1`}>{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image/Video side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={anim.viewport}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-1 lg:col-span-6 lg:col-start-7 relative aspect-[4/5] overflow-hidden group cursor-pointer"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            <img
              src={heroLeft}
              alt="Robéne atelier craftsmanship"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-sm bg-white/10 group-hover:border-white/60 group-hover:bg-white/20 transition-all duration-300">
                {isPlaying ? (
                  <Pause size={20} className="text-white" />
                ) : (
                  <Play size={20} className="text-white ml-0.5" />
                )}
              </div>
            </div>
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8">
              <p className={`${typography.overline} text-white/80`}>
                Watch the process
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CraftVideoSection;
