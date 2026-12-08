import "./App.css";
import EryxionWebsite from "./components/ErixiyonWebsite";
import { useState, useEffect } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
// Served from /public so it can be preloaded in index.html (the LCP image)
const logo = "/logo.webp";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Start downloading the below-the-fold sections while the splash plays,
    // so they are ready the moment the site appears.
    void import("./components/OurStory");
    void import("./components/Portfolio");
    void import("./components/HowWeWork");
    void import("./components/Contact");
    void import("./components/Footer");

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return (
    <div>
      <LayoutGroup>
        <AnimatePresence>
          {loading ? (
            <motion.div
              key="splash"
              className="fixed inset-0 flex items-center justify-center bg-black"
              exit={{ opacity: 0 }}
            >
              <motion.img
                layoutId="eryxion-logo"
                src={logo}
                alt="Eryxion logo"
                width={320}
                height={320}
                fetchPriority="high"
                decoding="async"
                className="h-80 w-80"
                initial={{
                  scale: 4,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  duration: 2,
                  ease: [0.16, 1, 0.3, 1],
                  // Fade in quickly so the logo counts as painted almost immediately
                  opacity: { duration: 0.25 },
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="website"
              className="min-h-screen bg-black"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <EryxionWebsite />
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
}

export default App;
