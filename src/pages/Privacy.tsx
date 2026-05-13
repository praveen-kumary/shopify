import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { spacing, typography, anim } from "@/lib/design";

const privacySections = [
  { id: "data-collection", title: "1. Data Collection" },
  { id: "use-of-info", title: "2. Use of Information" },
  { id: "cookies", title: "3. Cookies & Tracking" },
  { id: "third-party", title: "4. Third-Party Services" },
  { id: "user-rights", title: "5. Your Rights" },
];

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AnnouncementBar />
      <Navbar />

      <main className="flex-1 pb-24 sm:pb-32">
        {/* Page Header */}
        <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 border-b border-border">
          <div className={`${spacing.container} ${spacing.contentX} text-center`}>
            <motion.p
              initial={anim.fadeUp.initial}
              animate={anim.fadeUp.whileInView}
              transition={anim.transition}
              className={`${typography.overline} mb-6`}
            >
              Legal & Information
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...anim.transition, delay: 0.1 }}
              className={`${typography.h1} max-w-4xl mx-auto`}
            >
              Privacy Policy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...anim.transition, delay: 0.2 }}
              className={`${typography.meta} mt-8`}
            >
              Last Updated: October 2025
            </motion.p>
          </div>
        </section>

        {/* Content Layout */}
        <section className={`${spacing.container} ${spacing.contentX} pt-16 sm:pt-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative items-start">
            
            {/* Left Sidebar (Sticky Table of Contents) */}
            <aside className="lg:col-span-3 hidden lg:block sticky top-32">
              <p className={`${typography.overline} mb-6`}>Contents</p>
              <ul className="space-y-4">
                {privacySections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Right Content */}
            <article className="lg:col-span-7 lg:col-start-5 prose prose-stone max-w-none">
              <motion.div
                initial={anim.fadeUp.initial}
                whileInView={anim.fadeUp.whileInView}
                viewport={anim.viewport}
                transition={anim.transition}
                className="mb-12"
              >
                <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                  At Robéne Official, we are committed to protecting your personal information and your right to privacy. 
                  When you visit our website and use our services, you trust us with your personal information. 
                  We take your privacy very seriously. In this privacy policy, we seek to explain to you in the clearest way possible 
                  what information we collect, how we use it, and what rights you have in relation to it.
                </p>
              </motion.div>

              <div id="data-collection" className="scroll-mt-32 mb-16">
                <h2 className={`${typography.h3} mb-6`}>1. Data Collection</h2>
                <div className="space-y-6">
                  <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                    We collect personal information that you voluntarily provide to us when you register on the website, 
                    express an interest in obtaining information about us or our products and services, when you participate 
                    in activities on the website or otherwise when you contact us.
                  </p>
                  <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                    The personal information that we collect depends on the context of your interactions with us and the website, 
                    the choices you make, and the products and features you use. The personal information we collect may include:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li className={`${typography.body} text-sm sm:text-base`}>Names and Contact Data</li>
                    <li className={`${typography.body} text-sm sm:text-base`}>Payment Information</li>
                    <li className={`${typography.body} text-sm sm:text-base`}>Measurement and Sizing Profiles</li>
                  </ul>
                </div>
              </div>

              <div id="use-of-info" className="scroll-mt-32 mb-16">
                <h2 className={`${typography.h3} mb-6`}>2. Use of Information</h2>
                <div className="space-y-6">
                  <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                    We use personal information collected via our website for a variety of business purposes described below. 
                    We process your personal information for these purposes in reliance on our legitimate business interests, 
                    in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                  </p>
                  <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                    We use the information we collect or receive to fulfill and manage your orders, payments, returns, and exchanges 
                    made through the website. Due to the bespoke nature of our atelier, measurement data is securely stored exclusively 
                    for pattern drafting and tailoring purposes.
                  </p>
                </div>
              </div>

              <div id="cookies" className="scroll-mt-32 mb-16">
                <h2 className={`${typography.h3} mb-6`}>3. Cookies & Tracking</h2>
                <div className="space-y-6">
                  <p className={`${typography.body} text-sm sm:text-base leading-loose`}>
                    We may use cookies and similar tracking technologies to access or store information. 
                    Specific information about how we use such technologies and how you can refuse certain cookies is set out in our Cookie Notice.
                  </p>
                </div>
              </div>

              {/* Minimalist Contact Link at the bottom */}
              <div className="mt-20 pt-10 border-t border-border">
                <p className={`${typography.overline} mb-4`}>Questions?</p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-body text-foreground hover:text-primary transition-colors duration-300"
                >
                  Contact our Concierge &rarr;
                </Link>
              </div>

            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
