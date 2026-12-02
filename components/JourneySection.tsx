"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState, type ReactNode } from "react";

interface JourneyNode {
  id: string;
  label: string;
  period?: string;
  quote: string | null;
  highlight: boolean;
  content: ReactNode;
}

const nodes: JourneyNode[] = [
  {
    id: "NODE_1",
    label: "Associate Software Engineer · Trigvent Solutions",
    quote: "The title said Associate. The work said otherwise — and I proved it.",
    highlight: false,
    content: null,
  },
  {
    id: "NODE_2",
    label: "React.js → Next.js (Production App)",
    quote: "I didn't just write code. I owned outcomes.",
    highlight: false,
    content: (
      <div className="mt-4 flex flex-col gap-2">
        <div className="w-full h-2 bg-white/10 rounded overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "50%" }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="h-full bg-electricBlue shadow-[0_0_10px_#4f8ef7]"
          />
        </div>
        <span className="text-xs text-electricBlue font-sora font-semibold uppercase tracking-widest">
          50% Faster Initial Load
        </span>
      </div>
    ),
  },
  {
    id: "NODE_3",
    label: "Real-time UI with Pusher · Stripe Connect Integration",
    quote: "Live data. Live payments. Real users. Real stakes.",
    highlight: false,
    content: null,
  },
  {
    id: "NODE_4",
    label: "Lighthouse Performance & Accessibility",
    quote: "25+ screens. Consistent. Maintainable. Scalable.",
    highlight: false,
    content: (
      <div className="mt-4 flex gap-4">
        {["Performance", "Accessibility"].map((stat, i) => (
          <Counter key={i} target={90} label={stat} />
        ))}
      </div>
    ),
  },
  {
    id: "NODE_5",
    label: "Software Engineer (Promoted)",
    quote: "The work spoke. The title followed.",
    highlight: true,
    content: null,
  },
  {
    id: "NODE_6",
    label: "Frontend Developer · Knowella",
    period: "April 2026 – August 2026",
    quote: null,
    highlight: false,
    content: null,
  },
];

function Counter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 1500;
      const stepTime = Math.abs(Math.floor(duration / target));
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === target) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4 bg-white/5 border border-white/10 rounded backdrop-blur">
      <span className="text-4xl font-clash font-bold text-cyanGlow drop-shadow-[0_0_8px_#22d3ee]">
        {count}+
      </span>
      <span className="text-[10px] font-sora tracking-widest uppercase text-white/50 mt-1">{label}</span>
    </div>
  );
}

export default function JourneySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={containerRef} id="journey" className="relative min-h-[150vh] w-full bg-background px-4 py-32">
      <div className="max-w-5xl mx-auto flex">
        
        {/* Left Vertical SVG Timeline Rail */}
        <div className="relative w-12 md:w-24 shrink-0 -ml-4 md:ml-0 flex justify-center">
          <svg className="absolute top-0 bottom-0 w-2 h-full z-0" viewBox="0 0 8 1000" preserveAspectRatio="none">
            {/* Background Track */}
            <line x1="4" y1="0" x2="4" y2="1000" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            
            {/* Animated Fill Track */}
            <motion.line 
              x1="4" y1="0" x2="4" y2="1000" 
              stroke="#4f8ef7" strokeWidth="3" 
              style={{ pathLength }}
              className="drop-shadow-[0_0_5px_#4f8ef7]"
            />
          </svg>
        </div>

        {/* Right Content Nodes */}
        <div className="flex flex-col gap-32 pb-64 w-full">
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, x: 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: false, margin: "-150px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative pl-8 md:pl-16 w-full"
            >
              {/* Connector dot */}
              <div 
                className={`absolute left-[-24px] md:left-[-48px] top-4 w-4 h-4 md:w-6 md:h-6 rounded-full border-4 border-background flex items-center justify-center transform -translate-x-1/2 z-10
                ${node.highlight ? 'bg-cyanGlow shadow-[0_0_20px_#22d3ee] w-6 h-6 md:w-8 md:h-8 border-none' : 'bg-electricBlue shadow-[0_0_10px_#4f8ef7]'}
                `}
              >
                {node.highlight && <div className="w-full h-full bg-cyanGlow rounded-full animate-ping opacity-50 absolute" />}
              </div>
              
              {/* Node connecting line */}
              <div className="absolute left-[-20px] md:left-[-40px] top-6 w-8 md:w-16 h-[1px] bg-gradient-to-r from-electricBlue to-transparent z-0 opacity-50" />

              <div className={`p-6 md:p-10 rounded-2xl backdrop-blur-sm border transition-all duration-500
                ${node.highlight ? "bg-cyanGlow/10 border-cyanGlow/30 shadow-[0_0_40px_rgba(34,211,238,0.1)] hover:border-cyanGlow/60" : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"}
              `}>
                <h3 className={`text-2xl md:text-3xl font-clash font-bold ${node.period || node.quote ? "mb-4" : ""}
                  ${node.highlight ? "text-cyanGlow drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "text-white"}
                `}>
                  {node.label}
                </h3>

                {node.period && (
                  <p className="font-sora text-xs md:text-sm text-electricBlue font-semibold uppercase tracking-widest">
                    {node.period}
                  </p>
                )}

                {node.quote && (
                  <p className="font-sora text-lg md:text-xl text-white/70 italic font-light">
                    &quot;{node.quote}&quot;
                  </p>
                )}

                {node.content && (
                  <div className="mt-8">
                    {node.content}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}



