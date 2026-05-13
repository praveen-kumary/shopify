import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Instagram, MapPin, Send } from "lucide-react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { spacing, typography, anim, buttons } from "@/lib/design";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
  };

  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />

      {/* Hero */}
      <section className={`${spacing.sectionCompact} ${spacing.contentX} text-center`}>
        <motion.div
          initial={anim.fadeUp.initial}
          animate={{ opacity: 1, y: 0 }}
          transition={anim.transition}
        >
          <p className={`${typography.overline} mb-2`}>Get in Touch</p>
          <h1 className={typography.h1}>Contact Us</h1>
          <p className={`${typography.elegant} mt-3 max-w-md mx-auto`}>
            We'd love to hear from you. Whether you're interested in a consultation or have questions about our collections.
          </p>
        </motion.div>
      </section>

      {/* Contact Grid */}
      <section className={`${spacing.containerNarrow} ${spacing.contentX} pb-16 sm:pb-20 lg:pb-24`}>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact Info */}
          <motion.div
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={anim.transition}
            className="md:col-span-2 space-y-8"
          >
            <div>
              <h3 className={`${typography.overline} mb-3 font-semibold`}>Visit Us</h3>
              <div className={`flex items-start gap-2.5 ${typography.body}`}>
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>Robéne Atelier<br />Stockholm, Sweden</span>
              </div>
            </div>

            <div>
              <h3 className={`${typography.overline} mb-3 font-semibold`}>Reach Out</h3>
              <div className="space-y-3">
                <a href="mailto:info@robeneofficial.com" className={`flex items-center gap-2.5 ${typography.body} hover:text-foreground transition-colors`}>
                  <Mail size={16} className="text-primary" /> info@robeneofficial.com
                </a>
                <a href="https://instagram.com/robeneofficial" target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2.5 ${typography.body} hover:text-foreground transition-colors`}>
                  <Instagram size={16} className="text-primary" /> @robeneofficial
                </a>
              </div>
            </div>

            <div>
              <h3 className={`${typography.overline} mb-3 font-semibold`}>Appointments</h3>
              <p className={typography.body}>
                Book a private consultation at our atelier. Available Monday–Saturday, 10:00–18:00.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={anim.fadeUp.initial}
            whileInView={anim.fadeUp.whileInView}
            viewport={anim.viewport}
            transition={{ ...anim.transition, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={`${typography.meta} tracking-[0.2em] uppercase block mb-2`}>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/40 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className={`${typography.meta} tracking-[0.2em] uppercase block mb-2`}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-border bg-transparent px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/40 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>
            <div>
              <label className={`${typography.meta} tracking-[0.2em] uppercase block mb-2`}>Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full border border-border bg-transparent px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/40 transition-colors"
                placeholder="Bridal Consultation / General Inquiry"
              />
            </div>
            <div>
              <label className={`${typography.meta} tracking-[0.2em] uppercase block mb-2`}>Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full border border-border bg-transparent px-4 py-3 text-sm font-body text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-foreground/40 transition-colors resize-none"
                placeholder="Tell us about your vision..."
              />
            </div>
            <button type="submit" className={buttons.primary}>
              Send Message <Send size={12} />
            </button>
          </motion.form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
