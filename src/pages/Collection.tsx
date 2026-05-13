import { useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, Grid3X3, LayoutList, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, cards, anim } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const products = [
  { id: "1", name: "Aurelia Gown", price: "€4,200", category: "Evening", image: collection1 },
  { id: "2", name: "Celestine Dress", price: "€3,800", category: "Bridal", image: collection2 },
  { id: "3", name: "Vivienne Cocktail", price: "€2,600", category: "Cocktail", image: collection3 },
  { id: "4", name: "Seraphina Gown", price: "€5,100", category: "Evening", image: collection4 },
  { id: "5", name: "Isabelle Train", price: "€6,400", category: "Bridal", image: collection1 },
  { id: "6", name: "Margaux Mini", price: "€2,200", category: "Cocktail", image: collection2 },
  { id: "7", name: "Elodie Cape Gown", price: "€4,800", category: "Evening", image: collection3 },
  { id: "8", name: "Colette Slip", price: "€3,100", category: "Prom", image: collection4 },
];

const categories = ["All", "Evening", "Bridal", "Cocktail", "Prom"];

const ProductCard = ({ product, index }: { product: typeof products[0]; index: number }) => {
  return (
    <motion.div
      initial={anim.fadeUp.initial}
      whileInView={anim.fadeUp.whileInView}
      viewport={anim.viewport}
      transition={{ ...anim.transition, delay: index * anim.staggerDelay }}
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
        <div className="mt-3 space-y-0.5">
          <p className={`${typography.meta} tracking-[0.3em] uppercase`}>
            {product.category}
          </p>
          <h3 className={`${typography.cardTitle} group-hover:text-primary transition-colors`}>
            {product.name}
          </h3>
          <p className={typography.price}>{product.price}</p>
        </div>
      </Link>
    </motion.div>
  );
};

const Collection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [gridCols, setGridCols] = useState<2 | 3>(3);

  const filtered = activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative h-[35vh] min-h-[280px] flex items-center justify-center overflow-hidden"
      >
        <img
          src={collection1}
          alt="Evening collection"
          className="absolute inset-0 w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="relative text-center z-10 px-4">
          <p className={`${typography.overline} mb-2`}>
            Discover
          </p>
          <h1 className={typography.h1}>
            Evening Collection
          </h1>
          <p className={`${typography.elegant} mt-2`}>
            Timeless silhouettes for unforgettable nights
          </p>
        </div>
      </motion.section>

      {/* Toolbar */}
      <div className={`${spacing.container} ${spacing.contentX} py-4 flex items-center justify-between gap-4 border-b border-border`}>
        <div
          className="flex items-center gap-4 sm:gap-6 overflow-x-auto scrollbar-hide"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] sm:text-xs tracking-[0.2em] uppercase font-body transition-all duration-300 whitespace-nowrap relative pb-1 ${
                activeCategory === cat
                  ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-px after:bg-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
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
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        <p className={`${typography.meta} text-center tracking-wider mt-10`}>
          Showing {filtered.length} of {filtered.length} pieces
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Collection;
