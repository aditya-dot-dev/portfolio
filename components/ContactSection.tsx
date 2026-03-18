"use client";

import { motion } from "framer-motion";
import React from "react";

export default function ContactSection() {
  return (
    <section id="contact" className="relative w-full z-20 overflow-hidden" style={{ minHeight: "100vh", backgroundColor: "#07070f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      
      {/* Background elements */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-electricBlue/5 blur-[200px] rounded-full z-0 pointer-events-none" />

      {/* Wrapping content in a staggered framer motion parent */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-80px" }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        className="relative z-10 flex flex-col items-center justify-center w-full px-4"
      >
        {/* BLOCK 1 — Opening line */}
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          style={{ fontSize: "clamp(28px, 4vw, 56px)", fontFamily: "Clash Display", fontWeight: 700, color: "#f0eeea", textAlign: "center", lineHeight: 1.2, maxWidth: "700px" }}
        >
          Let&apos;s build something worth scrolling for.
        </motion.h2>

        {/* BLOCK 2 — Subtext */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          style={{ fontSize: "16px", color: "rgba(240,238,234,0.5)", textAlign: "center", maxWidth: "480px", marginTop: "16px", fontFamily: "Sora" }}
        >
          I&apos;m always open to new opportunities, collaborations, and interesting conversations.
        </motion.p>

        {/* BLOCK 3 — Two styled buttons side by side */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px", marginTop: "48px" }}
        >
          <motion.a
            href="mailto:aadityac91@gmail.com"
            style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "16px 28px", border: "1px solid rgba(79, 142, 247, 0.4)",
              borderRadius: "50px", background: "rgba(79, 142, 247, 0.08)",
              color: "#4f8ef7", fontSize: "15px", fontFamily: "Sora", textDecoration: "none",
              transition: "all 0.3s ease"
            }}
            whileHover={{
              backgroundColor: "rgba(79, 142, 247, 0.18)",
              borderColor: "#4f8ef7",
              boxShadow: "0 0 24px rgba(79, 142, 247, 0.3)",
              y: -2
            }}
          >
            ✉ aadityac91@gmail.com
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/aditya-dot-dev"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "16px 28px", border: "1px solid rgba(34, 211, 238, 0.4)",
              borderRadius: "50px", background: "rgba(34, 211, 238, 0.08)",
              color: "#22d3ee", fontSize: "15px", fontFamily: "Sora", textDecoration: "none",
              transition: "all 0.3s ease"
            }}
            whileHover={{
              backgroundColor: "rgba(34, 211, 238, 0.18)",
              borderColor: "#22d3ee",
              boxShadow: "0 0 24px rgba(34, 211, 238, 0.3)",
              y: -2
            }}
          >
            ↗ linkedin.com/in/aditya-dot-dev
          </motion.a>
        </motion.div>

        {/* BLOCK 4 — Divider line */}
        <motion.hr
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          style={{ width: "100%", maxWidth: "200px", border: "none", borderTop: "1px solid rgba(255,255,255,0.08)", margin: "64px auto 0" }}
        />

        {/* BLOCK 5 — Footer text */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
          }}
          style={{ fontSize: "12px", color: "rgba(240,238,234,0.25)", textAlign: "center", fontFamily: "Sora", lineHeight: 1.8, marginTop: "24px" }}
        >
          <p>Designed & built by Aditya Chauhan · 2025</p>
          <p>Every pixel, intentional.</p>
        </motion.div>
      </motion.div>

    </section>
  );
}



