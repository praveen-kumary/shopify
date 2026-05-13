import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, Heart, Minus, Plus, Ruler, Truck, RotateCcw } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, anim, buttons } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection2 from "@/assets/collection-2.jpg";
import collection3 from "@/assets/collection-3.jpg";
import collection4 from "@/assets/collection-4.jpg";

const allProducts: Record<string, {
  name: string; price: string; category: string; description: string;
  details: string[]; images: string[];
}> = {
  "1": {
    name: "Aurelia Gown",
    price: "€4,200",
    category: "Evening",
    description: "A sculptural masterpiece in silk charmeuse, the Aurelia features a dramatic one-shoulder silhouette with hand-draped pleating that cascades into a sweeping train. Designed for women who command every room they enter.",
    details: [
      "100% Italian silk charmeuse",
      "Hand-draped asymmetric bodice",
      "Concealed side zipper with hook closure",
      "Chapel-length train",
      "Fully lined in silk",
      "Made to order — allow 8-10 weeks",
    ],
    images: [collection1, collection2, collection3, collection4],
  },
};

const sizes = ["FR 34", "FR 36", "FR 38", "FR 40", "FR 42", "FR 44"];

const Product = () => {
  const { id } = useParams();
  const product = allProducts[id || "1"] || allProducts["1"];
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const detailsRef = useRef(null);
  const detailsInView = useInView(detailsRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* Breadcrumb */}
      <div className={`${spacing.container} ${spacing.contentX} py-4 sm:py-6`}>
        <Link
          to="/collection"
          className="inline-flex items-center gap-2 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-primary font-body transition-colors"
        >
          <ChevronLeft size={14} />
          Back to Collection
        </Link>
      </div>

      {/* Product Layout */}
      <section className={`${spacing.container} ${spacing.contentX} pb-16 sm:pb-20 lg:pb-24`}>
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 xl:gap-20">
          {/* Gallery */}
          <div className="space-y-3">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="aspect-[3/4] overflow-hidden bg-secondary"
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-[3/4] overflow-hidden border-2 transition-colors ${
                    activeImage === i ? "border-primary" : "border-transparent hover:border-muted-foreground/30"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="relative">
            <motion.div
              ref={detailsRef}
              initial={{ opacity: 0, x: 20 }}
              animate={detailsInView ? { opacity: 1, x: 0 } : {}}
              transition={anim.transition}
              className="lg:py-8 lg:sticky lg:top-24"
            >
              <p className={`${typography.overline} text-primary`}>
              {product.category}
            </p>
            <h1 className={`${typography.h1} mt-2`}>
              {product.name}
            </h1>
            <p className={`${typography.price} text-base sm:text-lg mt-3`}>{product.price}</p>

            <div className="h-px bg-border my-6 sm:my-8" />

            <p className={`${typography.elegant} text-sm sm:text-base`}>
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="mt-8 sm:mt-10">
              <div className="flex items-center justify-between mb-3">
                <span className={`${typography.meta} tracking-[0.2em] uppercase text-foreground`}>
                  Select Size
                </span>
                <button className="flex items-center gap-1 text-[10px] sm:text-xs text-primary font-body hover:underline">
                  <Ruler size={12} />
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-[10px] sm:text-xs tracking-[0.15em] font-body border transition-all duration-300 ${
                      selectedSize === size
                        ? "border-primary text-primary bg-primary/5"
                        : "border-border text-muted-foreground hover:border-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex gap-3">
              <button className={`flex-1 ${buttons.accent}`}>
                Add to Bag
              </button>
              <button
                onClick={() => setLiked(!liked)}
                className={`w-12 sm:w-14 flex items-center justify-center border transition-colors ${
                  liked ? "border-primary text-primary" : "border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground"
                }`}
              >
                <Heart size={18} fill={liked ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Info rows */}
            <div className="mt-8 space-y-4">
              {[
                { icon: Truck, text: "Complimentary worldwide shipping" },
                { icon: RotateCcw, text: "14-day return policy" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground font-body">
                  <Icon size={16} className="text-primary/60" />
                  {text}
                </div>
              ))}
            </div>

            {/* Details Accordion */}
            <div className="mt-10 border-t border-border">
              <details className="group" open>
                <summary className="flex items-center justify-between py-4 sm:py-5 cursor-pointer outline-none">
                  <span className={`${typography.meta} tracking-[0.2em] uppercase text-foreground`}>
                    Product Details
                  </span>
                  <Plus size={14} className="text-muted-foreground group-open:hidden" />
                  <Minus size={14} className="text-muted-foreground hidden group-open:block" />
                </summary>
                <ul className="pb-4 sm:pb-6 space-y-2.5">
                  {product.details.map((d) => (
                    <li key={d} className={`${typography.body} flex items-start gap-2.5`}>
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {d}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Product;
