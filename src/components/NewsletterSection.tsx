import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { spacing, typography, anim, buttons } from "@/lib/design";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  return (
    <section className={`${spacing.section} ${spacing.contentX}`}>
      <motion.div
        initial={anim.fadeUp.initial}
        whileInView={anim.fadeUp.whileInView}
        viewport={anim.viewport}
        transition={anim.transition}
        className="max-w-lg mx-auto text-center"
      >
        <p className={`${typography.overline} mb-1.5`}>Newsletter</p>
        <h2 className={`${typography.h2} mb-2`}>10% Off Your First Order</h2>
        <p className={`${typography.body} mb-8`}>
          Exclusive access to new collections and private events.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-0 border border-border"
        >
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent px-4 py-3.5 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3.5 bg-foreground text-background text-[9px] sm:text-[10px] tracking-[0.15em] uppercase font-body hover:bg-foreground/85 transition-colors flex items-center gap-2 flex-shrink-0"
          >
            Join <ArrowRight size={11} />
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default NewsletterSection;
