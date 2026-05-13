import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { spacing, typography, cards, anim } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const collections = [
  { title: "Evening", image: collection1, href: "/collection" },
  { title: "Bridal", image: collection2, href: "/bridal" },
  { title: "Cocktail", image: collection3, href: "/collection" },
  { title: "Prom", image: collection4, href: "/prom" },
];

const CollectionCard = ({ item, index }: { item: typeof collections[0]; index: number }) => {
  return (
    <motion.div
      initial={anim.fadeUp.initial}
      whileInView={anim.fadeUp.whileInView}
      viewport={anim.viewport}
      transition={{ ...anim.transition, delay: index * anim.staggerDelay }}
    >
      <Link to={item.href} className="group relative overflow-hidden block">
        <div className={cards.imageWrapper}>
          <img
            src={item.image}
            alt={item.title}
            className={cards.image}
          />
          <div className={cards.overlay} />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <h3 className="font-display text-xs sm:text-sm tracking-[0.15em] uppercase text-foreground">
            {item.title}
          </h3>
          <ArrowUpRight size={13} className="text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
        </div>
      </Link>
    </motion.div>
  );
};

const CollectionGrid = () => {
  return (
    <section id="collections" className={`${spacing.section} ${spacing.contentX}`}>
      <div className={spacing.container}>
        <motion.div
          initial={anim.fadeUp.initial}
          whileInView={anim.fadeUp.whileInView}
          viewport={anim.viewport}
          transition={anim.transition}
          className={`flex items-end justify-between ${spacing.subheadingGap}`}
        >
          <div>
            <p className={`${typography.overline} mb-1.5`}>Discover</p>
            <h2 className={typography.h2}>Collections</h2>
          </div>
          <Link to="/collection" className={`hidden sm:inline-flex ${typography.overline} hover:text-foreground transition-colors`}>
            View all
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {collections.map((item, i) => (
            <CollectionCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionGrid;
