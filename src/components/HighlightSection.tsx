import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { spacing, typography, cards, anim, buttons } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection3 from "@/assets/collection-3.jpg";

const HighlightSection = () => {
  return (
    <section className={`${spacing.section} ${spacing.contentX}`}>
      <div className={spacing.container}>
        <motion.div
          initial={anim.fadeUp.initial}
          whileInView={anim.fadeUp.whileInView}
          viewport={anim.viewport}
          transition={anim.transition}
          className={`flex items-end justify-between ${spacing.subheadingGap}`}
        >
          <div>
            <p className={`${typography.overline} mb-1.5`}>Spotlight</p>
            <h2 className={typography.h2}>Campaign Highlights</h2>
          </div>
          <Link to="/collection" className={`hidden sm:inline-flex ${buttons.ghost}`}>
            View all <ArrowRight size={11} />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {/* Highlight Card 1 — Full width campaign */}
          <motion.div
            initial={anim.revealImage.initial}
            whileInView={anim.revealImage.whileInView}
            viewport={anim.viewport}
            transition={anim.revealTransition}
            className="relative group overflow-hidden"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={collection1}
                alt="Spring Summer 2026 Campaign"
                className={cards.image}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8 z-10">
              <p className={`${typography.overline} text-white/60 mb-1`}>Campaign</p>
              <h3 className="font-display text-xl sm:text-2xl text-white font-semibold mb-3 drop-shadow-md">
                Spring Summer '26
              </h3>
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-white font-body transition-all duration-300 hover:gap-3"
              >
                Discover <ArrowRight size={11} />
              </Link>
            </div>
          </motion.div>

          {/* Highlight Card 2 — Collection feature */}
          <motion.div
            initial={anim.revealImage.initial}
            whileInView={anim.revealImage.whileInView}
            viewport={anim.viewport}
            transition={{ ...anim.revealTransition, delay: 0.15 }}
            className="relative group overflow-hidden"
          >
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={collection3}
                alt="Bridal Collection"
                className={cards.image}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 lg:p-8 z-10">
              <p className={`${typography.overline} text-white/60 mb-1`}>Collection</p>
              <h3 className="font-display text-xl sm:text-2xl text-white font-semibold mb-3 drop-shadow-md">
                Bridal Couture
              </h3>
              <Link
                to="/bridal"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/80 hover:text-white font-body transition-all duration-300 hover:gap-3"
              >
                Explore <ArrowRight size={11} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HighlightSection;
