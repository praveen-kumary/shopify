import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { spacing, typography, anim } from "@/lib/design";
import logoLoreal from "@/assets/logo-loreal.png";
import logoVogue from "@/assets/logo-vogue.png";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";
import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/hero-right.jpg";

const trustedEvents = [
  { event: "Nobel Prize Banquet", person: "Isabel Adrian", role: "TV Personality", image: heroLeft },
  { event: "Vogue Scandinavia", person: "Martina Bonnier", role: "Editor in-Chief", image: heroRight },
  { event: "YSL Event", person: "Zainab Jones", role: "Beauty Influencer", image: collection1 },
  { event: "Miss Denmark 2025", person: "Amanda Petri", role: "Miss Denmark 2020", image: collection2 },
  { event: "L'Oréal Paris Event", person: "Zainab Jones", role: "Beauty Influencer", image: collection3 },
  { event: "Fenty Beauty Event", person: "Zainab Jones", role: "Beauty Influencer", image: collection4 },
];

const brands = [
  { type: "image" as const, src: logoVogue, alt: "Vogue Scandinavia" },
  { type: "image" as const, src: logoLoreal, alt: "L'Oréal Paris" },
  { type: "text" as const, text: "YVES SAINT LAURENT", alt: "YSL" },
  { type: "text" as const, text: "FENTY BEAUTY", alt: "Fenty Beauty" },
  { type: "text" as const, text: "LYKO", alt: "Lyko" },
];

const TrustedBySection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0));
    setScrollLeft(scrollRef.current?.scrollLeft || 0);
  };
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current.offsetLeft || 0);
    scrollRef.current.scrollLeft = scrollLeft - (x - startX) * 1.5;
  };

  const scrollBy = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section>
      {/* ═══ TRUSTED BY — Premium Logo Bar ═══ */}
      <div className="border-y border-border py-10 sm:py-12 lg:py-14 overflow-hidden">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`${typography.overline} text-center mb-8 sm:mb-10`}
        >
          Trusted by
        </motion.p>

        {/* Scrolling logo marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative w-full flex bg-background group/marquee"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)"
          }}
        >
          <div className="flex w-max animate-logo-scroll items-center gap-x-16 sm:gap-x-20 md:gap-x-28 pr-16 sm:pr-20 md:pr-28">
            {[...brands, ...brands, ...brands, ...brands, ...brands, ...brands].map((brand, i) => (
              <div
                key={`${brand.alt}-${i}`}
                className="flex-shrink-0 flex items-center justify-center h-16"
              >
                {brand.type === "image" ? (
                  <img
                    src={brand.src}
                    alt={brand.alt}
                    className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain opacity-40 grayscale group-hover/marquee:opacity-90 group-hover/marquee:grayscale-0 transition-all duration-500 cursor-pointer"
                    draggable={false}
                  />
                ) : (
                  <span className="font-display text-base sm:text-lg md:text-xl tracking-[0.2em] sm:tracking-[0.25em] uppercase text-foreground/25 group-hover/marquee:text-foreground/80 transition-all duration-500 cursor-pointer whitespace-nowrap select-none">
                    {brand.text}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ═══ EVENTS & PRESS CAROUSEL ═══ */}
      <div className={spacing.section}>
        <div className={`${spacing.container} ${spacing.contentX} ${spacing.subheadingGap}`}>
          <motion.div
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={anim.transition}
            className="flex items-end justify-between"
          >
            <div>
              <p className={`${typography.overline} mb-1`}>Featured</p>
              <h2 className={typography.h3}>Events & Press</h2>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollBy("left")}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300"
                aria-label="Scroll left"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                onClick={() => scrollBy("right")}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-all duration-300"
                aria-label="Scroll right"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        </div>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          className="flex gap-4 sm:gap-5 overflow-x-auto cursor-grab active:cursor-grabbing scroll-smooth pl-4 sm:pl-6 lg:pl-8 xl:pl-[calc((100vw-80rem)/2+2rem)] pr-4 sm:pr-6 lg:pr-8 xl:pr-[calc((100vw-80rem)/2+2rem)] pb-4 -mb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" }}
        >
          {trustedEvents.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="flex-shrink-0 w-[200px] sm:w-[240px] md:w-[260px] group"
            >
              <div className="aspect-[3/4] overflow-hidden bg-secondary">
                <img
                  src={item.image}
                  alt={`${item.person} at ${item.event}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                  draggable={false}
                />
              </div>
              <div className="mt-2.5">
                <p className="font-display text-xs sm:text-sm text-foreground font-medium">{item.person}</p>
                <p className="text-[10px] sm:text-[11px] text-muted-foreground font-body mt-0.5">{item.role}</p>
                <p className={`${typography.meta} tracking-[0.15em] uppercase mt-0.5`}>{item.event}</p>
              </div>
            </motion.div>
          ))}
          <div className="flex-shrink-0 w-4" />
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
