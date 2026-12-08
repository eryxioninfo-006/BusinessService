import { lazy, Suspense } from "react";
import FloatingLogo from "./FloatingLogo";
import { LandingPage } from "./LandingPage";
import { Navbar } from "./Navbar";
import { Services } from "./Services";

// Below-the-fold sections load in separate chunks after the hero is on screen
const OurStory = lazy(() =>
  import("./OurStory").then((m) => ({ default: m.OurStory })),
);
const Portfolio = lazy(() =>
  import("./Portfolio").then((m) => ({ default: m.Portfolio })),
);
const HowWeWork = lazy(() =>
  import("./HowWeWork").then((m) => ({ default: m.HowWeWork })),
);
const Contact = lazy(() =>
  import("./Contact").then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() =>
  import("./Footer").then((m) => ({ default: m.Footer })),
);

export default function EryxionWebsite() {
  return (
    <div className="min-h-screen bg-[#050505] text-white w-full">
      {/* Skip link: visible only when a keyboard user presses Tab */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-black"
      >
        Skip to main content
      </a>

      {/* Navigation */}
      <Navbar />

      <FloatingLogo />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* Hero */}
        <LandingPage />

        {/* Services */}
        <Services />

        <Suspense fallback={null}>
          {/* About */}
          <OurStory />

          {/* Portfolio */}
          <Portfolio />

          {/* Process */}
          <HowWeWork />

          {/* Contact */}
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        {/* Footer */}
        <Footer />
      </Suspense>
    </div>
  );
}
