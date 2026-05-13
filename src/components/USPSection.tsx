import { motion } from "framer-motion";
import { Clock, Gem, MapPin, Ruler } from "lucide-react";
import { spacing, typography, anim } from "@/lib/design";

const usps = [
  {
    icon: Clock,
    title: "5–6 Weeks",
    subtitle: "Evening Dresses",
    detail: "Bridal gowns 8–12 weeks",
  },
  {
    icon: Gem,
    title: "100% Handmade",
    subtitle: "Atelier Crafted",
    detail: "Every stitch by hand",
  },
  {
    icon: MapPin,
    title: "Made in Europe",
    subtitle: "European Atelier",
    detail: "Premium materials sourced locally",
  },
  {
    icon: Ruler,
    title: "Tailor-Made",
    subtitle: "Custom Fit",
    detail: "Made to your exact measurements",
  },
];

const USPSection = () => {
  return (
    <section className={`${spacing.sectionCompact} ${spacing.contentX} border-y border-border`}>
      <div className={spacing.container}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {usps.map((usp, i) => (
            <motion.div
              key={usp.title}
              initial={anim.fadeUp.initial}
              whileInView={anim.fadeUp.whileInView}
              viewport={anim.viewport}
              transition={{ ...anim.transition, delay: i * anim.staggerDelay }}
              className="text-center"
            >
              <usp.icon size={20} className="text-foreground mx-auto mb-3" strokeWidth={1.3} />
              <p className="font-display text-sm sm:text-base text-foreground font-semibold tracking-wide">
                {usp.title}
              </p>
              <p className="text-[11px] sm:text-xs text-muted-foreground font-body mt-1">
                {usp.subtitle}
              </p>
              <p className={`${typography.meta} mt-0.5`}>
                {usp.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default USPSection;
