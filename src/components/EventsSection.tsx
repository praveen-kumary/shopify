import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const events = [
  { event: "Nobel Prize Banquet", person: "Isabel Adrian", role: "TV Personality", collection: "Robéne Couture Collection" },
  { event: "Yves Saint Laurent Event", person: "Zainab Jones", role: "Beauty Influencer", collection: "Robéne Couture Collection" },
  { event: "Vogue Scandinavia", person: "Martina Bonnier", role: "Editor in-Chief", collection: "Robéne Signature Collection" },
  { event: "Miss Denmark Event 2025", person: "Amanda Petri", role: "Miss Denmark 2020", collection: "Robéne Couture Collection" },
  { event: "L'Oréal Paris Event", person: "Zainab Jones", role: "Beauty Influencer", collection: "Robéne Couture SS25" },
  { event: "Fenty Beauty Event", person: "Zainab Jones", role: "Beauty Influencer", collection: "Robéne Collection SS25" },
];

const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((i) => (i + 1) % events.length);
  const prev = () => setActiveIndex((i) => (i - 1 + events.length) % events.length);

  return (
    <section className="py-20 bg-secondary/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.4em] uppercase text-primary font-body mb-3">
            Trusted By
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground">
            Robéne × Events
          </h2>
        </motion.div>

        {/* Event carousel */}
        <div className="relative max-w-2xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
            className="text-center py-8 px-6 border border-border bg-card"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-primary font-body mb-4">
              {events[activeIndex].event}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-2">
              {events[activeIndex].person}
            </h3>
            <p className="font-body text-sm text-muted-foreground mb-1">
              {events[activeIndex].role}
            </p>
            <p className="font-elegant text-sm italic text-primary/70">
              {events[activeIndex].collection}
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-6 mt-6">
            <button
              onClick={prev}
              className="p-2 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-xs tracking-[0.2em] text-muted-foreground font-body">
              {String(activeIndex + 1).padStart(2, "0")} / {String(events.length).padStart(2, "0")}
            </span>
            <button
              onClick={next}
              className="p-2 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-4">
            {events.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "bg-primary w-6" : "bg-muted-foreground/30"
                }`}
                aria-label={`Go to event ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
