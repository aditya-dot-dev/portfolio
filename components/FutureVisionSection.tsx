"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const FutureVisionScene = dynamic(() => import("./FutureVisionScene"), { ssr: false });

export default function FutureVisionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });
  
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const fullText = "The future is immersive.\n\n3D websites.\nScroll-driven stories.\nExperiences that breathe.\n\nI'm not chasing trends.\nI'm chasing the feeling I had back in Kurukshetra —\nwhen code first came alive on my screen.\n\nNow I want to make others feel that too.";

  useEffect(() => {
    if (!isInView || isComplete) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [isInView, isComplete, fullText]);

  useEffect(() => {
    if (!isInView) {
      setDisplayText("");
      setIsComplete(false);
    }
  }, [isInView]);

  return (
    <section ref={containerRef} id="vision" className="bg-background overflow-hidden" style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
      
      {/* 3D Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.4 }}>
        <FutureVisionScene />
      </div>

      {isInView && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "48px", textAlign: "center", padding: "0 24px", maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 10 }}>
          
          {/* Typewriter block */}
          <div style={{ fontSize: "clamp(15px, 1.8vw, 20px)", lineHeight: "1.9", color: "#f0eeea", whiteSpace: "pre-wrap", fontFamily: "Sora" }}>
            {displayText}
            {!isComplete && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="ml-1 inline-block w-2 bg-electricBlue h-[1em] align-middle"
              />
            )}
          </div>

          {/* Final glowing line — only appears after typewriter completes */}
          <motion.p
            style={{ fontSize: "clamp(22px, 3.5vw, 40px)", fontWeight: 700, color: "#4f8ef7", fontFamily: "Clash Display", textShadow: "0 0 40px rgba(79,142,247,0.6), 0 0 80px rgba(79,142,247,0.3)", textAlign: "center", lineHeight: 1.3 }}
            initial={{ opacity: 0, y: 20 }}
            animate={isComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            &quot;This story is still being written.&quot;
          </motion.p>

        </div>
      )}

    </section>
  );
}



