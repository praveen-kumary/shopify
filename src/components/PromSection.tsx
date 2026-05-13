import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { spacing, typography, cards, anim, buttons } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const promDresses = [
  { id: "p1", name: "Draped Metallic", image: collection1 },
  { id: "p2", name: "Illusion Drape", image: collection2 },
  { id: "p3", name: "Gilded Halter", image: collection3 },
  { id: "p4", name: "Ornamented Form", image: collection4 },
];

const PromSection = () => {
  return (
    <section className={`${spacing.section} ${spacing.contentX}`}>
      <div className={spacing.container}>
        <div className="bg-card p-6 sm:p-10 lg:p-14">
          {/* Header */}
          <motion.div
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={anim.transition}
            className={`flex items-end justify-between ${spacing.subheadingGap}`}
          >
            <div>
              <p className={`${typography.overline} mb-1.5`}>New arrival</p>
              <h2 className={typography.h2}>Prom '26</h2>
            </div>
            <Link to="/prom" className={`hidden sm:flex ${buttons.ghost}`}>
              Shop all <ArrowRight size={11} />
            </Link>
          </motion.div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {promDresses.map((dress, i) => (
              <motion.div
                key={dress.id}
                initial={anim.fadeUp.initial}
                whileInView={anim.fadeUp.whileInView}
                viewport={anim.viewport}
                transition={{ ...anim.transition, delay: i * anim.staggerDelay }}
              >
                <Link to={`/product/${dress.id}`} className="group block">
                  <div className={cards.imageWrapper}>
                    <img src={dress.image} alt={dress.name} className={cards.image} />
                    <div className={cards.overlay} />
                  </div>
                  <p className="font-body text-xs sm:text-sm tracking-[0.1em] text-muted-foreground mt-2.5 group-hover:text-foreground transition-colors duration-300">
                    {dress.name}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="sm:hidden text-center mt-8">
            <Link to="/prom" className={buttons.ghost}>
              Shop all <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromSection;
