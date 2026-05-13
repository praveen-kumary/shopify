import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3X3, LayoutList, ChevronDown, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, cards, anim, buttons, grids } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const promProducts = [
  { id: "p1", name: "Draped Metallic Gown", price: "3 500 SEK", color: "Gold", image: collection1 },
  { id: "p2", name: "Illusion Drape", price: "2 800 SEK", color: "Champagne", image: collection2 },
  { id: "p3", name: "Gilded Halter", price: "3 200 SEK", color: "Bronze", image: collection3 },
  { id: "p4", name: "Ornamented Form", price: "4 000 SEK", color: "Emerald", image: collection4 },
  { id: "p5", name: "Satin Cascade", price: "2 500 SEK", color: "Navy", image: collection1 },
  { id: "p6", name: "Crystal Column", price: "3 800 SEK", color: "Silver", image: collection2 },
  { id: "p7", name: "Velvet Dream", price: "2 900 SEK", color: "Burgundy", image: collection3 },
  { id: "p8", name: "Stardust Mini", price: "1 800 SEK", color: "Black", image: collection4 },
];

const colors = ["All", "Gold", "Champagne", "Bronze", "Emerald", "Navy", "Silver", "Burgundy", "Black"];

const Prom = () => {
  const [activeColor, setActiveColor] = useState("All");
  const [gridCols, setGridCols] = useState<2 | 3>(3);

  const filtered = activeColor === "All" ? promProducts : promProducts.filter((p) => p.color === activeColor);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[38vh] min-h-[300px] flex items-center justify-center overflow-hidden"
      >
        <img
          src={collection4}
          alt="Prom collection hero"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
        <div className="relative text-center z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <Sparkles size={12} className="text-primary" />
            <p className={typography.overline}>
              Prom Season 2026
            </p>
            <Sparkles size={12} className="text-primary" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className={`${typography.h1} italic`}
          >
            The Look Everyone Remembers
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className={`${typography.elegant} mt-3 max-w-md mx-auto`}
          >
            From 1 500 – 4 000 SEK. Book your appointment and find the dress that makes prom unforgettable.
          </motion.p>
        </div>
      </motion.section>

      {/* Toolbar */}
      <div className={`${spacing.container} ${spacing.contentX} py-4 flex flex-wrap items-center justify-between gap-3 border-b border-border`}>
        <div
          className="flex items-center gap-3 sm:gap-4 overflow-x-auto scrollbar-hide"
        >
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setActiveColor(c)}
              className={`text-[11px] sm:text-xs tracking-[0.2em] uppercase font-body whitespace-nowrap transition-all duration-300 relative pb-1 ${
                activeColor === c
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <button className="flex items-center gap-2 text-[11px] sm:text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground font-body transition-colors whitespace-nowrap">
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Sort</span>
            <ChevronDown size={12} />
          </button>
          <div className="hidden sm:flex items-center gap-1 border-l border-border pl-4">
            <button
              onClick={() => setGridCols(3)}
              className={`p-1.5 transition-colors ${gridCols === 3 ? "text-primary" : "text-muted-foreground"}`}
            >
              <Grid3X3 size={16} />
            </button>
            <button
              onClick={() => setGridCols(2)}
              className={`p-1.5 transition-colors ${gridCols === 2 ? "text-primary" : "text-muted-foreground"}`}
            >
              <LayoutList size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className={`${spacing.section} ${spacing.contentX}`}>
        <div className={`${spacing.container} grid gap-3 sm:gap-4 ${gridCols === 3 ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}>
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={anim.fadeUp.initial}
              whileInView={anim.fadeUp.whileInView}
              viewport={anim.viewport}
              transition={{ ...anim.transition, delay: i * anim.staggerDelay }}
            >
              <Link to={`/product/${product.id}`} className="group block">
                <div className={cards.imageWrapper}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={cards.image}
                  />
                  <div className={cards.overlay} />
                  <div className={cards.quickView}>
                    <span className={cards.quickViewText}>
                      Quick View
                    </span>
                  </div>
                </div>
                <div className="mt-2 sm:mt-3 space-y-0.5">
                  <h3 className={`${typography.cardTitle} group-hover:text-primary transition-colors`}>
                    {product.name}
                  </h3>
                  <p className={typography.price}>{product.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className={`${typography.meta} text-center tracking-wider mt-10`}>
          Showing {filtered.length} of {filtered.length} pieces
        </p>
      </section>

      {/* CTA */}
      <section className={`${spacing.section} ${spacing.contentX} text-center`}>
        <div className="max-w-lg mx-auto">
          <p className={`${typography.overline} mb-2`}>
            Limited Availability
          </p>
          <h2 className={typography.h2}>
            Book Your Prom Fitting
          </h2>
          <p className={`${typography.elegant} mt-3`}>
            Visit our boutique for a personal styling experience. Prom dresses are in high demand — book early to secure your perfect look.
          </p>
          <Link to="/contact" className={`mt-6 sm:mt-8 ${buttons.primary}`}>
            Book Appointment
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Prom;
