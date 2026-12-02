"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.5 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <motion.section
      ref={containerRef}
      id="hero"
      className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      style={{ opacity, scale, y }}
    >
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <HeroScene />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none z-0" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="max-w-full text-[clamp(1.7rem,6.2vw,4.5rem)] leading-[1.05] font-clash font-bold text-foreground mb-4 tracking-tight drop-shadow-2xl whitespace-nowrap"
        >
          Aditya Chauhan
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-lg md:text-2xl font-sora text-white/60 mb-8 tracking-wide sm:tracking-widest font-light text-balance"
        >
          Frontend-Focused Full-Stack Engineer · Product Builder
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="min-h-20"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="text-base md:text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed text-balance"
          >
            Building fast, scalable web applications with React, Next.js, TypeScript & Node.js — from crisp UIs to real-time systems.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Scroll CTA */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-electricBlue mb-4"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 4V20M12 20L6 14M12 20L18 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
        <span className="text-xs text-white/40 tracking-[0.2em] font-light uppercase">
          Scroll to begin the journey
        </span>
      </motion.div>
    </motion.section>
  );
}



