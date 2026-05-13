/**
 * ════════════════════════════════════════════════════
 *  ROBÉNE DESIGN TOKENS
 *  Centralized design system for easy global changes.
 *  Change values here → updates everywhere.
 * ════════════════════════════════════════════════════
 */

// ── SECTION SPACING ─────────────────────────────────
// Standard vertical padding for all sections.
// Use these for py-* on every <section> wrapper.
export const spacing = {
  /** Full section vertical padding — reduced for better flow on mobile */
  section: "py-12 sm:py-16 lg:py-20",
  /** Compact section padding */
  sectionCompact: "py-8 sm:py-10 lg:py-12",
  /** Inner content padding (horizontal) */
  contentX: "px-4 sm:px-6 lg:px-8",
  /** Max content width wrapper */
  container: "max-w-7xl mx-auto",
  /** Narrow content width (for text-heavy areas) */
  containerNarrow: "max-w-5xl mx-auto",
  /** Section gap between heading and content */
  headingGap: "mb-6 sm:mb-8 lg:mb-10",
  /** Small gap after subheading */
  subheadingGap: "mb-4 sm:mb-6 lg:mb-8",
} as const;

// ── TYPOGRAPHY ──────────────────────────────────────
// Consistent font class patterns.
export const typography = {
  /** Page title (h1) — used once per page */
  h1: "font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-foreground tracking-wide leading-tight",
  /** Section heading (h2) */
  h2: "font-display text-2xl sm:text-3xl lg:text-4xl text-foreground font-semibold leading-snug tracking-wide",
  /** Sub-section heading (h3) */
  h3: "font-display text-lg sm:text-xl lg:text-2xl text-foreground font-medium",
  /** Product card title */
  cardTitle: "font-display text-xs sm:text-sm text-foreground",
  /** Section overline — "DISCOVER", "FEATURED", etc. */
  overline: "text-[9px] sm:text-[10px] tracking-[0.4em] uppercase text-muted-foreground font-body",
  /** Body text */
  body: "font-body text-xs sm:text-sm text-muted-foreground leading-relaxed",
  /** Elegant italic descriptors */
  elegant: "font-elegant text-xs sm:text-sm lg:text-base text-muted-foreground italic leading-relaxed",
  /** Price text */
  price: "font-body text-xs sm:text-sm text-muted-foreground",
  /** Tiny meta text (durations, counts) */
  meta: "text-[9px] sm:text-[10px] text-muted-foreground/60 font-body",
} as const;

// ── BUTTONS ─────────────────────────────────────────
export const buttons = {
  /** Primary CTA — dark filled */
  primary:
    "inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-foreground text-background text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-body hover:bg-foreground/85 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300",
  /** Primary inverted — white filled */
  primaryLight:
    "inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-white text-foreground text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-body hover:bg-primary hover:text-primary-foreground hover:scale-[1.02] active:scale-[0.98] transition-all duration-300",
  /** Accent CTA — brand color filled */
  accent:
    "inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-primary text-primary-foreground text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-body hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300",
  /** Ghost text link with arrow */
  ghost:
    "inline-flex items-center gap-2 text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-muted-foreground font-body hover:text-foreground hover:gap-3 transition-all duration-300",
} as const;

// ── CARDS & IMAGES ──────────────────────────────────
export const cards = {
  /** Standard product image wrapper */
  imageWrapper: "aspect-[3/4] overflow-hidden bg-secondary relative",
  /** Image with hover zoom */
  image: "w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105",
  /** Hover overlay with slight darkening */
  overlay: "absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
  /** Quick view label with frosted glass backdrop blur */
  quickView:
    "absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
  quickViewText: "block w-full text-center py-2.5 sm:py-3 bg-white/10 backdrop-blur-md border border-white/20 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase font-body text-white hover:bg-white/20 transition-colors duration-300",
} as const;

// ── ANIMATION PRESETS ───────────────────────────────
export const anim = {
  /** Standard fade-up for sections */
  fadeUp: { initial: { opacity: 0, y: 15 }, whileInView: { opacity: 1, y: 0 } },
  /** Cinematic clip-path reveal for large imagery */
  revealImage: { 
    initial: { clipPath: "inset(100% 0 0 0)", scale: 1.05 }, 
    whileInView: { clipPath: "inset(0 0 0 0)", scale: 1 } 
  },
  /** Image transition config */
  revealTransition: { duration: 1.2, ease: [0.77, 0, 0.175, 1] },
  /** Fade-up with viewport config */
  viewport: { once: true, margin: "-30px" as const },
  /** Standard transition */
  transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
  /** Stagger delay multiplier */
  staggerDelay: 0.08,
} as const;

// ── GRID PATTERNS ───────────────────────────────────
export const grids = {
  /** 2-col mobile, 4-col desktop product grid */
  products: "grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4",
  /** 2-col mobile, 3-col desktop */
  productsWide: "grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4",
} as const;
