"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const tools = [
  "Cursor", "Loveable", "Stitch", "Claude", "Gemini", "ChatGPT", "ChatGPT Codex",
  "Google AI Studio", "MCP Servers", "Figma Make", "Figma.io", "UXMagic.ai", "Antigravity", "VS Code"
];

export default function AIEraSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, margin: "-100px" });

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const, staggerChildren: 0.4 } },
  };

  const [graphProgress, setGraphProgress] = useState(0);

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setGraphProgress(1);
      }, 5000); // 5 seconds delay for graph
      return () => clearTimeout(timer);
    } else {
      setGraphProgress(0);
    }
  }, [inView]);

  return (
    <section ref={containerRef} id="ai-era" className="relative min-h-[120vh] w-full flex flex-col justify-center items-center bg-background px-4 py-32 overflow-hidden z-20">
      
      {/* Neural Background */}
      <div className="absolute inset-0 z-0 bg-gradient-radial from-purpleHighlight/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center gap-24">
        
        {/* Step 1: Text */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={textVariants}
          className="text-center font-sora text-xl md:text-3xl text-white/50 font-light leading-relaxed max-w-3xl"
        >
          <motion.p variants={textVariants} className="mb-4">
            &quot;The last few months changed everything.&quot;
          </motion.p>
          <motion.p variants={textVariants} className="mb-4">
            &quot;I stopped fighting the tools.&quot;
          </motion.p>
          <motion.p variants={textVariants} className="font-medium text-electricBlue drop-shadow-[0_0_10px_#4f8ef7]">
            &quot;I started conducting them.&quot;
          </motion.p>
        </motion.div>

        {/* Step 2: Tools Layout */}
        <div className="relative w-full max-w-[800px] my-16 z-10 flex flex-wrap justify-center gap-3 mx-auto">
          <div className="absolute inset-0 bg-purpleHighlight/20 blur-[150px] rounded-full z-0 opacity-50 pointer-events-none" />
          
          {tools.map((tool, index) => {
            return (
              <motion.div
                key={tool}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 200, damping: 20 }}
                className="relative z-10 px-4 py-2 rounded-[24px] border text-[14px] font-sora transition-all duration-200 cursor-default"
                style={{
                  backgroundColor: "rgba(79, 142, 247, 0.1)",
                  borderColor: "rgba(79, 142, 247, 0.3)",
                  color: "#f0eeea",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(79, 142, 247, 0.2)";
                  e.currentTarget.style.borderColor = "#4f8ef7";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(79, 142, 247, 0.1)";
                  e.currentTarget.style.borderColor = "rgba(79, 142, 247, 0.3)";
                }}
              >
                {tool}
              </motion.div>
            );
          })}
        </div>

        {/* Step 3 & 4: Stats and Graph */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
          
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 1, delay: 4.5 }}
            className="flex flex-col gap-8 font-sora"
          >
            <div className="border-l border-electricBlue/50 pl-6 space-y-2 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-electricBlue shadow-[0_0_10px_#4f8ef7]" />
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">2–3 months</p>
              <p className="text-sm text-electricBlue/80 uppercase tracking-widest">of exploration</p>
            </div>
            
            <div className="border-l border-cyanGlow/50 pl-6 space-y-2 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-cyanGlow shadow-[0_0_10px_#22d3ee]" />
              <p className="text-4xl font-clash font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyanGlow to-white">10x productivity</p>
              <p className="text-sm text-cyanGlow/80 uppercase tracking-widest">acceleration</p>
            </div>
            
            <div className="border-l border-purpleHighlight/50 pl-6 space-y-2 relative">
              <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-purpleHighlight shadow-[0_0_10px_#a78bfa]" />
              <p className="text-2xl font-bold text-white">1 developer.</p>
              <p className="text-lg text-purpleHighlight uppercase tracking-widest mt-1">The output of a team.</p>
            </div>
          </motion.div>

          {/* Graph */}
          <div className="relative w-full h-48 md:h-64 flex items-end">
            <svg className="w-full h-full drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" preserveAspectRatio="none" viewBox="0 0 100 100">
              <motion.path
                d="M 0 90 L 40 90 Q 50 90 55 80 L 80 10 L 100 5"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: graphProgress }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f8ef7" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
                </linearGradient>
              </defs>
            </svg>
            <motion.div
              initial={{ opacity: 0 }}
              animate={graphProgress > 0.5 ? { opacity: 1 } : { opacity: 0 }}
              className="absolute top-10 right-4 md:right-10 bg-black/60 backdrop-blur border border-cyanGlow/30 text-cyanGlow text-xs md:text-sm font-mono px-3 py-1 rounded-full shadow-[0_0_15px_#22d3ee]"
            >
              AI Era begins →
            </motion.div>
          </div>

        </div>

        {/* Closing Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={graphProgress === 1 ? { opacity: 1, scale: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-16 text-center text-2xl md:text-5xl font-clash font-bold text-white tracking-widest shadow-xl p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-xl"
        >
          <span className="opacity-50 font-sora font-light">&quot;AI is not a replacement.</span> <br />
          <span className="text-electricBlue drop-shadow-[0_0_15px_rgba(79,142,247,0.8)]">It is an amplifier.&quot;</span>
        </motion.div>

      </div>
    </section>
  );
}



