import { motion } from "framer-motion";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, anim } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";
import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/hero-right.jpg";

const lookbookImages = [
  { id: 1, src: heroLeft, alt: "Robéne SS26 Look 1", span: "col-span-2 row-span-2", aspect: "aspect-[3/4]" },
  { id: 2, src: collection1, alt: "Robéne SS26 Look 2", span: "col-span-1 row-span-1", aspect: "aspect-[3/4]" },
  { id: 3, src: collection2, alt: "Robéne SS26 Look 3", span: "col-span-1 row-span-1", aspect: "aspect-[3/4]" },
  { id: 4, src: collection3, alt: "Robéne SS26 Look 4", span: "col-span-1 row-span-2", aspect: "aspect-[2/3]" },
  { id: 5, src: heroRight, alt: "Robéne SS26 Look 5", span: "col-span-1 row-span-1", aspect: "aspect-square" },
  { id: 6, src: collection4, alt: "Robéne SS26 Look 6", span: "col-span-1 row-span-1", aspect: "aspect-square" },
  { id: 7, src: collection1, alt: "Robéne SS26 Look 7", span: "col-span-2 row-span-1", aspect: "aspect-[16/9]" },
  { id: 8, src: collection2, alt: "Robéne SS26 Look 8", span: "col-span-1 row-span-1", aspect: "aspect-[3/4]" },
  { id: 9, src: heroLeft, alt: "Robéne SS26 Look 9", span: "col-span-1 row-span-2", aspect: "aspect-[2/3]" },
  { id: 10, src: collection3, alt: "Robéne SS26 Look 10", span: "col-span-1 row-span-1", aspect: "aspect-[3/4]" },
  { id: 11, src: collection4, alt: "Robéne SS26 Look 11", span: "col-span-1 row-span-1", aspect: "aspect-[3/4]" },
  { id: 12, src: heroRight, alt: "Robéne SS26 Look 12", span: "col-span-2 row-span-1", aspect: "aspect-[16/9]" },
];

const LookbookImage = ({ img, index }: { img: typeof lookbookImages[0]; index: number }) => {
  return (
    <motion.div
      initial={anim.fadeUp.initial}
      whileInView={anim.fadeUp.whileInView}
      viewport={anim.viewport}
      transition={{ ...anim.transition, delay: (index % 4) * anim.staggerDelay }}
      className={`${img.span} group relative overflow-hidden cursor-pointer`}
    >
      <div className={`${img.aspect} w-full overflow-hidden bg-secondary`}>
        <img
          src={img.src}
          alt={img.alt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-all duration-500 flex items-end justify-start p-4">
        <div className="translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <p className="text-[10px] tracking-[0.3em] uppercase font-body text-white drop-shadow-md">
            Look {String(img.id).padStart(2, "0")}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Lookbook = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* Minimal Hero */}
      <section className={`${spacing.section} ${spacing.contentX} text-center`}>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className={`${typography.overline} mb-3`}
        >
          Spring / Summer 2026
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className={typography.h1}
        >
          Lookbook
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "50px" }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="h-px bg-foreground/30 mx-auto mt-4 mb-4"
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className={`${typography.elegant} max-w-md mx-auto`}
        >
          A visual journey through the Robéne SS26 collection — where timeless craftsmanship meets contemporary silhouettes.
        </motion.p>
      </section>

      {/* Masonry-style Grid */}
      <section className={`${spacing.container} ${spacing.contentX} pb-14 sm:pb-20 lg:pb-24`}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 auto-rows-min">
          {lookbookImages.map((img, i) => (
            <LookbookImage key={img.id} img={img} index={i} />
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className={`${spacing.sectionCompact} ${spacing.contentX} text-center border-t border-border`}>
        <div className="max-w-xl mx-auto">
          <p className="font-elegant text-xl sm:text-2xl text-foreground italic leading-relaxed">
            "Fashion is not about utility. It's about an ideal — a vision of a more beautiful life."
          </p>
          <p className={`${typography.meta} tracking-[0.3em] uppercase mt-5`}>
            — Robéne Atelier
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Lookbook;
