import { Instagram, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { spacing, typography } from "@/lib/design";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className={`${spacing.container} ${spacing.contentX} py-12 sm:py-16`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand + Description */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-display text-lg tracking-[0.15em] text-foreground mb-4 font-semibold uppercase">
              Robéne
            </h3>
            <p className={`${typography.body} mb-4`}>
              Tailor-made luxury evening dresses and bridal couture. Handcrafted with passion in our European atelier.
            </p>
            <p className={`${typography.elegant} text-xs sm:text-sm`}>
              Each gown is a work of art — designed to make every woman feel extraordinary on her most important day.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className={`${typography.overline} mb-4 font-semibold`}>Collections</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Evening Dresses", to: "/collection" },
                { label: "Bridal Gowns", to: "/bridal" },
                { label: "Cocktail", to: "/collection" },
                { label: "Prom", to: "/prom" },
                { label: "Couture", to: "/collection" },
              ].map((item) => (
                <Link key={item.label} to={item.to} className="text-xs text-muted-foreground hover:text-foreground transition-colors font-body">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className={`${typography.overline} mb-4 font-semibold`}>Information</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "About Us", to: "/about" },
                { label: "Lookbook", to: "/lookbook" },
                { label: "Size Guide", to: "/size-guide" },
                { label: "Shipping", to: "/shipping" },
                { label: "Contact", to: "/contact" },
              ].map((item) => (
                <Link key={item.label} to={item.to} className="text-xs text-muted-foreground hover:text-foreground transition-colors font-body">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`${typography.overline} mb-4 font-semibold`}>Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@robeneofficial.com"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <Mail size={14} /> info@robeneofficial.com
              </a>
              <a
                href="https://instagram.com/robeneofficial"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors font-body"
              >
                <Instagram size={14} /> @robeneofficial
              </a>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-body">
                <MapPin size={14} /> Stockholm, Sweden
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`${typography.meta} tracking-wider`}>
            © 2026 Robéne Official. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className={`${typography.meta} tracking-wider hover:text-foreground transition-colors`}>
              Privacy
            </Link>
            <Link to="/privacy" className={`${typography.meta} tracking-wider hover:text-foreground transition-colors`}>
              Terms
            </Link>
            <Link to="/privacy" className={`${typography.meta} tracking-wider hover:text-foreground transition-colors`}>
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
