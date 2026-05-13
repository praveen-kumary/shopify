import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus } from "lucide-react";
import { typography, buttons } from "@/lib/design";
import collection1 from "@/assets/collection-1.jpg";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

// Dummy cart data
const cartItems = [
  { id: 1, name: "Aurelia Gown", size: "FR 36", price: "€4,200", quantity: 1, image: collection1 },
];

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[110] w-full sm:w-[420px] bg-background border-l border-border/50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-8 border-b border-border/50">
              <h2 className={`${typography.overline}`}>Shopping Bag (1)</h2>
              <button
                onClick={onClose}
                className="p-2 -mr-2 text-muted-foreground hover:text-foreground transition-all hover:rotate-90 duration-500"
                aria-label="Close cart"
              >
                <X size={20} strokeWidth={1} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto hidden-scrollbar">
              {cartItems.length > 0 ? (
                <div className="px-8 py-10 flex flex-col gap-10">
                  {/* Cart Items */}
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-6 group">
                      <div className="w-28 aspect-[3/4] overflow-hidden bg-secondary shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover object-top" />
                      </div>
                      
                      <div className="flex flex-col flex-1 py-1 justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-display text-base text-foreground">{item.name}</h3>
                            <button className="text-muted-foreground hover:text-destructive transition-colors">
                              <X size={14} strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className={`${typography.meta} uppercase tracking-widest text-muted-foreground/80`}>Size: {item.size}</p>
                        </div>
                        
                        <div className="flex items-end justify-between mt-4">
                          <div className="flex items-center border border-border/50 rounded-sm">
                            <button className="px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors">
                              <Minus size={10} />
                            </button>
                            <span className="font-body text-xs w-6 text-center">{item.quantity}</span>
                            <button className="px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors">
                              <Plus size={10} />
                            </button>
                          </div>
                          <p className="font-body text-sm tracking-wide text-foreground">{item.price}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                  <p className="font-display text-xl mb-3">Your bag is empty</p>
                  <p className={`${typography.body} mb-8 max-w-[250px]`}>Discover our latest collections and find your perfect piece.</p>
                  <button onClick={onClose} className={buttons.primary}>
                    Return to Shop
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-8 border-t border-border/50 bg-background/95 backdrop-blur-md">
                <div className="flex justify-between items-center mb-8">
                  <span className={`${typography.overline} text-foreground font-medium`}>Subtotal</span>
                  <span className="font-display text-lg tracking-wide text-foreground">€4,200</span>
                </div>
                <button className={`w-full ${buttons.primary} py-4 text-[10px]`}>
                  Secure Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
