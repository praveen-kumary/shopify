import { motion } from "framer-motion";
import { ArrowRight, Scissors, Ruler, Sparkles, Heart, Clock, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, cards, anim, buttons, grids } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const processSteps = [
  {
    icon: Heart,
    step: "01",
    title: "Discovery & Consultation",
    description:
      "Begin with a private appointment at our atelier. Share your vision, try on silhouettes, and explore fabrics — this is where your dream dress starts to take shape.",
    duration: "1–2 hours",
  },
  {
    icon: Ruler,
    step: "02",
    title: "Design & Measurements",
    description:
      "Our designer sketches your bespoke gown based on your preferences. Precise body measurements are taken to ensure a flawless, custom fit from shoulder to hem.",
    duration: "2–3 hours",
  },
  {
    icon: Scissors,
    step: "03",
    title: "Crafting & Toile Fitting",
    description:
      "A muslin prototype is hand-crafted to perfect the structure and drape. You'll attend a toile fitting where we refine every seam and proportion before cutting the final fabric.",
    duration: "4–6 weeks",
  },
  {
    icon: Sparkles,
    step: "04",
    title: "Final Creation & Embellishment",
    description:
      "Your gown is meticulously constructed in the chosen fabric with hand-sewn beading, lace appliqués, or embroidery. Every detail is finished to couture standards.",
    duration: "4–6 weeks",
  },
  {
    icon: CheckCircle2,
    step: "05",
    title: "Final Fitting & Delivery",
    description:
      "Try on your completed gown for the final fitting. Minor adjustments are made on the spot. Your dress is then pressed, packaged in a luxury garment bag, and ready for your day.",
    duration: "1–2 weeks",
  },
];

const Bridal = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* ═══ FULL-WIDTH HERO — Image or Video option ═══ */}
      <section className="relative w-full h-[70vh] sm:h-[80vh] lg:h-[85vh] min-h-[450px] sm:min-h-[550px] overflow-hidden">
        {/* 
          Replace <img> with <video autoPlay muted loop playsInline> when client wants video hero.
        */}
        <img
          src={collection2}
          alt="Bridal collection hero"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-foreground/60 via-foreground/20 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-end px-4 sm:px-8 lg:px-20 pb-8 sm:pb-12 lg:pb-16 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`${typography.overline} text-white/60 mb-2 sm:mb-3`}
          >
            Bridal Collection
          </motion.p>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.3 } }
            }}
            className="flex flex-wrap"
          >
            {"Set in Elegance".split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
                }}
                className={`${typography.h1} text-white uppercase mr-4 last:mr-0`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={`${typography.elegant} text-white/80 mt-3 sm:mt-4 max-w-md`}
          >
            The bridal collection is a tribute to women whose strength and elegance define their era
            — translated into timeless silhouettes crafted for the modern bride.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-5 sm:mt-6"
          >
            <Link to="/contact" className={buttons.primaryLight}>
              Book Your Bridal Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══ BRIDAL PRODUCT GRID ═══ */}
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
              <p className={`${typography.overline} mb-1.5`}>New Arrivals</p>
              <h2 className={typography.h2}>Signature Gowns</h2>
            </div>
            <Link to="/collection" className={`hidden sm:inline-flex ${buttons.ghost}`}>
              View All <ArrowRight size={12} />
            </Link>
          </motion.div>
          
          <div className={grids.products}>
            {[
              { id: "1", name: "The Seraphina", price: "€6,200", image: collection1 },
              { id: "2", name: "The Celestine", price: "€5,800", image: collection2 },
              { id: "3", name: "The Isabelle", price: "€7,400", image: collection3 },
              { id: "4", name: "The Margaux", price: "€4,900", image: collection4 },
            ].map((gown, i) => (
              <motion.div
                key={gown.id}
                initial={anim.fadeUp.initial}
                whileInView={anim.fadeUp.whileInView}
                viewport={anim.viewport}
                transition={{ ...anim.transition, delay: i * anim.staggerDelay }}
              >
                <Link to={`/product/${gown.id}`} className="group block">
                  <div className={cards.imageWrapper}>
                    <img src={gown.image} alt={gown.name} className={cards.image} />
                    <div className={cards.overlay} />
                    <div className={cards.quickView}>
                      <span className={cards.quickViewText}>Quick View</span>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-3 space-y-0.5">
                    <h3 className={`${typography.cardTitle} group-hover:text-primary transition-colors`}>
                      {gown.name}
                    </h3>
                    <p className={typography.price}>{gown.price}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile View All */}
          <div className="sm:hidden text-center mt-6">
            <Link to="/collection" className={buttons.ghost}>
              View All <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ TIMELINE PROCESS ═══ */}
      <section className={`${spacing.section} ${spacing.contentX}`}>
        <div className={spacing.containerNarrow}>
          <motion.div
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={anim.transition}
            className={`text-center ${spacing.headingGap}`}
          >
            <p className={`${typography.overline} mb-1.5`}>Your Journey</p>
            <h2 className={typography.h2}>From Dream to Dress</h2>
            <p className={`${typography.elegant} mt-2.5 max-w-md mx-auto`}>
              Every Robéne bridal gown is made-to-order. Here's what to expect when you commission your bespoke piece.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line — left on mobile, center on desktop */}
            <div className="absolute left-5 sm:left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {processSteps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={step.step}
                  initial={anim.fadeUp.initial}
                  whileInView={anim.fadeUp.whileInView}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ ...anim.transition, delay: i * anim.staggerDelay }}
                  className={`relative flex items-start gap-4 sm:gap-6 mb-8 sm:mb-10 last:mb-0 md:gap-0 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-5 sm:left-6 md:left-1/2 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background -translate-x-1 mt-1 z-10 shadow-[0_0_15px_hsla(30,8%,38%,0.6)]" />

                  <div
                    className={`ml-12 sm:ml-14 md:ml-0 md:w-[45%] ${
                      isEven ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"
                    }`}
                  >
                    <div className={`flex items-center gap-2 sm:gap-2.5 mb-1.5 sm:mb-2 flex-wrap ${isEven ? "md:justify-end" : ""}`}>
                      <step.icon size={14} className="text-primary sm:w-[15px] sm:h-[15px]" />
                      <span className={`${typography.meta} tracking-[0.3em] uppercase`}>
                        Step {step.step}
                      </span>
                      <span className={`flex items-center gap-1 ${typography.meta}`}>
                        <Clock size={8} className="sm:w-[9px] sm:h-[9px]" />
                        {step.duration}
                      </span>
                    </div>
                    <h3 className={`${typography.h3} mb-1 sm:mb-1.5`}>{step.title}</h3>
                    <p className={typography.body}>{step.description}</p>
                  </div>

                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ ATELIER VIDEO SECTION ═══ */}
      <section className={`relative ${spacing.section} overflow-hidden bg-secondary`}>
        <div className={`${spacing.container} ${spacing.contentX} grid lg:grid-cols-2 gap-8 lg:gap-14 items-center`}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={anim.viewport}
            transition={anim.transition}
            className="order-2 lg:order-1"
          >
            <p className={`${typography.overline} mb-2`}>Inside the Atelier</p>
            <h2 className={typography.h2}>
              The Art of
              <br />
              <span className="italic font-elegant font-normal text-primary">Couture Tailoring</span>
            </h2>
            <p className={`${typography.elegant} mt-4 max-w-md`}>
              Every stitch is placed with intention. Watch our master tailors transform raw silk and
              delicate lace into a gown that fits like it was born on you — because it was made only
              for you.
            </p>
            <div className="mt-6 space-y-2.5">
              {["200+ hours of handwork per gown", "Sourced from Italian & French mills", "Three fittings included"].map(
                (point) => (
                  <div key={point} className="flex items-center gap-2.5 text-[11px] sm:text-xs text-muted-foreground font-body">
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    {point}
                  </div>
                )
              )}
            </div>
            <Link to="/collection" className={`mt-8 ${buttons.ghost}`}>
              Explore Fabrics <ArrowRight size={12} />
            </Link>
          </motion.div>

          <motion.div
            initial={anim.revealImage.initial}
            whileInView={anim.revealImage.whileInView}
            viewport={anim.viewport}
            transition={{ ...anim.revealTransition, delay: 0.15 }}
            className="order-1 lg:order-2 aspect-[4/5] overflow-hidden relative group cursor-pointer"
          >
            <video autoPlay muted loop playsInline poster={collection3} className={cards.image}>
              <source src="https://cdn.coverr.co/videos/coverr-sewing-machine-stitching-fabric-3930/1080p.mp4" type="video/mp4" />
            </video>
            <div className={cards.overlay} />
          </motion.div>
        </div>
      </section>

      {/* ═══ CTA ═══ */}
      <section className={`${spacing.section} ${spacing.contentX} text-center`}>
        <motion.div
          initial={anim.fadeUp.initial}
          whileInView={anim.fadeUp.whileInView}
          viewport={anim.viewport}
          transition={anim.transition}
          className="max-w-lg mx-auto"
        >
          <p className={`${typography.overline} mb-1.5`}>Private Experience</p>
          <h2 className={typography.h2}>Book Your Bridal Appointment</h2>
          <p className={`${typography.elegant} mt-3 mb-6`}>
            Visit our atelier for an exclusive, one-on-one styling experience with our bridal
            consultants. Your journey to the perfect dress starts here.
          </p>
          <Link to="/contact" className={buttons.primary}>
            Schedule a Visit
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Bridal;
