import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { spacing, typography, anim, buttons } from "@/lib/design";
import heroRight from "@/assets/hero-right.jpg";

const FeaturedPiece = () => {
  return (
    <section className={`${spacing.section} ${spacing.contentX}`}>
      <div className={spacing.container}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-8 lg:gap-8 items-center">
          <motion.div
            initial={anim.revealImage.initial}
            whileInView={anim.revealImage.whileInView}
            viewport={anim.viewport}
            transition={anim.revealTransition}
            className="md:col-span-1 lg:col-span-6 overflow-hidden"
          >
            <img
              src={heroRight}
              alt="Featured Robéne evening dress"
              className="w-full aspect-[4/5] object-cover object-top"
            />
          </motion.div>

          <motion.div
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={{ ...anim.transition, delay: 0.2 }}
            className="md:col-span-1 lg:col-span-5 lg:col-start-8 flex flex-col justify-center"
          >
            <p className={`${typography.overline} mb-3`}>Featured</p>
            <h2 className={`${typography.h2} mb-5`}>The Art of Couture</h2>
            <p className={`${typography.body} mb-8 max-w-sm`}>
              Every Robéne gown is meticulously handcrafted to perfection. From the finest silk to
              the most delicate embroidery, each piece tells a story of timeless elegance.
            </p>
            <div className="flex gap-8 sm:gap-10 mb-8">
              {[
                { value: "5–6", label: "Weeks" },
                { value: "100%", label: "Handmade" },
                { value: "Global", label: "Shipping" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-lg sm:text-xl text-foreground font-semibold">{stat.value}</p>
                  <p className={`${typography.overline} mt-1`}>{stat.label}</p>
                </div>
              ))}
            </div>
            <Link to="/contact" className={`self-start ${buttons.primary}`}>
              Book Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPiece;
