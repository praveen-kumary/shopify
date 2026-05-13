import { useState, useEffect } from "react";
import { Menu, X, Search, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import SearchModal from "./SearchModal";
import CartDrawer from "./CartDrawer";

const navLinks = [
  { label: "Bridal", href: "/bridal" },
  { label: "Collections", href: "/collection" },
  { label: "Prom", href: "/prom" },
  { label: "Evening", href: "/collection" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setCartOpen(false);
  }, [location.pathname]);

  // Lock body scroll when modals are open
  useEffect(() => {
    if (mobileOpen || searchOpen || cartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen, searchOpen, cartOpen]);

  return (
    <>
      <nav
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-background/98 backdrop-blur-xl shadow-[0_1px_0_hsl(0_0%_90%)]"
            : "bg-background/95 backdrop-blur-md border-b border-border"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-foreground hover:text-primary transition-colors w-8 flex items-center justify-start"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="font-display text-lg sm:text-xl tracking-[0.2em] font-semibold text-foreground uppercase hover:text-primary transition-colors duration-300 absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
          >
            Robéne
          </Link>

          {/* Desktop nav — border on active page, subtle border on hover */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`
                    text-[11px] tracking-[0.15em] uppercase font-body 
                    px-4 py-2 border transition-all duration-300
                    ${
                      isActive
                        ? "text-foreground border-foreground/40"
                        : "text-muted-foreground border-transparent hover:border-foreground/20 hover:text-foreground"
                    }
                  `}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 hover:scale-110 transform"
              aria-label="Search"
            >
              <Search size={16} />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-muted-foreground hover:text-foreground transition-colors duration-300 hover:scale-110 transform"
              aria-label="Cart"
            >
              <ShoppingBag size={16} />
              {/* Optional: Add a cart counter dot here if items > 0 */}
              <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-primary rounded-full" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 top-[calc(3.5rem+1px)] bg-foreground/10 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            {/* Menu Panel */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden overflow-hidden bg-background border-b border-border relative z-50"
            >
              <div className="px-6 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`
                          block py-2.5 text-sm tracking-[0.2em] uppercase font-body 
                          transition-all duration-300
                          ${
                            isActive
                              ? "text-foreground font-medium"
                              : "text-muted-foreground hover:text-foreground hover:pl-2"
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.3 }}
                  className="mt-4 pt-4 border-t border-border"
                >
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center py-3 bg-foreground text-background text-[10px] tracking-[0.3em] uppercase font-body hover:bg-foreground/90 transition-colors"
                  >
                    Book Appointment
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </nav>
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
