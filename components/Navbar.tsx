"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/50 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        <button
          onClick={() => scrollTo("hero")}
          className="text-2xl font-clash font-bold text-electricBlue tracking-tighter"
        >
          AC
        </button>

        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide">
          {["About", "Projects", "AI Era", "Contact"].map((item) => (
            <button
              key={item}
              onClick={() =>
                scrollTo(item.toLowerCase().replace(" ", "-"))
              }
              className="hover:text-cyanGlow transition-colors duration-200"
            >
              {item}
            </button>
          ))}
        </div>
        
        {/* Mobile menu could be added here, for now it's hidden as per specs or simple enough */}
      </div>
    </motion.nav>
  );
}



