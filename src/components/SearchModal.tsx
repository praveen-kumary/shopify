import { motion, AnimatePresence } from "framer-motion";
import { X, Search as SearchIcon, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { typography, cards } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";
import collection3 from "@/assets/collection-3.jpg";
import heroRight from "@/assets/hero-right.jpg";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const quickFilters = ["Bridal", "Evening", "In Stock", "Size 36", "New Arrivals"];

const trendingCollections = [
  { title: "Bridal Couture '26", image: collection3, link: "/bridal", price: "Explore" },
  { title: "Aurelia Evening Gown", image: heroRight, link: "/collection", price: "€4,200" },
  { title: "Silk Wrap Dress", image: collection1, link: "/collection", price: "€1,850" },
];

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] bg-[#0a0a0a] text-white flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="absolute top-0 w-full flex items-center justify-between px-6 sm:px-10 lg:px-16 py-6 sm:py-8 z-10">
            <span className="text-[10px] tracking-[0.4em] uppercase text-white/50 font-body">Search & Discover</span>
            <button
              onClick={onClose}
              className="p-2 -mr-2 text-white/50 hover:text-white transition-all hover:rotate-90 duration-500"
              aria-label="Close search"
            >
              <X size={24} strokeWidth={1} />
            </button>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 pt-24 lg:pt-0">
            {/* Left: Input & Quick Links */}
            <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 lg:pr-24 lg:border-r border-white/10 pb-12 lg:pb-0">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                className="relative"
              >
                <input
                  type="text"
                  placeholder="Type to search..."
                  className="w-full bg-transparent border-b border-white/20 focus:border-white py-4 text-4xl sm:text-5xl lg:text-6xl font-display text-white placeholder:text-white/20 outline-none transition-colors duration-700"
                  autoFocus
                />
                <SearchIcon 
                  size={28} 
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white/30 hidden sm:block" 
                  strokeWidth={1}
                />
              </motion.div>

              {/* Quick Filters */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="flex flex-wrap gap-2 mt-6"
              >
                {quickFilters.map((filter) => (
                  <button key={filter} className="px-4 py-1.5 rounded-full border border-white/20 text-xs font-body tracking-wider text-white/70 hover:text-white hover:border-white transition-colors duration-300">
                    {filter}
                  </button>
                ))}
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.5 } }
                }}
                className="mt-16 sm:mt-20"
              >
                <p className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-body mb-8">Trending Keywords</p>
                <div className="flex flex-wrap gap-x-10 gap-y-6">
                  {["Silk Slip Dresses", "Bridal Veils", "Velvet Evening", "Prom Editorials"].map((term) => (
                    <motion.div
                      key={term}
                      variants={{
                        hidden: { opacity: 0, y: 15 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
                      }}
                    >
                      <Link
                        to="/collection"
                        onClick={onClose}
                        className="group flex items-center gap-3 text-sm sm:text-base lg:text-lg font-display tracking-wide text-white/60 hover:text-white transition-colors duration-500"
                      >
                        {term}
                        <ArrowRight size={16} strokeWidth={1} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-white" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Visual Merchandising (Rich Media) */}
            <div className="hidden lg:flex flex-col justify-center bg-white/5 px-16 xl:px-24">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="flex justify-between items-end mb-10"
              >
                <p className="text-[10px] tracking-[0.4em] uppercase text-white/50 font-body">
                  Instant Results
                </p>
                <Link to="/collection" onClick={onClose} className="text-xs uppercase tracking-widest text-white/70 hover:text-white border-b border-transparent hover:border-white transition-all pb-1">
                  View All
                </Link>
              </motion.div>
              
              <div className="grid grid-cols-3 gap-6 xl:gap-8">
                {trendingCollections.map((col, i) => (
                  <motion.div
                    key={col.title}
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0 0 0 0)" }}
                    transition={{ duration: 1.2, delay: 0.4 + (i * 0.15), ease: [0.77, 0, 0.175, 1] }}
                    className="relative group cursor-pointer"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-white/10 relative">
                      <img
                        src={col.image}
                        alt={col.title}
                        className={cards.image}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
                    </div>
                    
                    {/* Add to Bag overlay on image hover */}
                    <div className="absolute inset-x-0 bottom-16 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 flex justify-center pointer-events-none">
                      <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[9px] uppercase tracking-widest px-6 py-3 font-body pointer-events-auto hover:bg-white hover:text-black transition-colors">
                        Quick Add
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col">
                      <p className="font-display text-sm tracking-wide text-white group-hover:text-white/80 transition-colors">
                        {col.title}
                      </p>
                      <p className="font-body text-xs text-white/50 mt-1">{col.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
