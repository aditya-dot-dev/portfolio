"use client";


import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Chrome, Monitor } from "lucide-react";
import React, { useRef } from "react";

function ExperimentCard({
  icon: Icon,
  title,
  tech,
  note,
  badge,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tech: string;
  note: string;
  badge: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative w-full md:w-80 h-96 p-8 rounded-2xl flex flex-col justify-between 
        backdrop-blur-[12px] bg-white/[0.04] border border-white/[0.08] 
        hover:hover:border-cyanGlow/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] 
        transition-colors duration-500 overflow-hidden"
    >
      <div style={{ transform: "translateZ(30px)" }} className="flex justify-between items-start">
        <Icon className="w-10 h-10 text-white/50" />
        <span className="px-3 py-1 rounded bg-black/40 text-[10px] tracking-widest font-sora text-white/40 uppercase border border-white/10">
          {badge}
        </span>
      </div>

      <div style={{ transform: "translateZ(40px)" }}>
        <h3 className="text-2xl font-clash font-bold text-white mb-2">{title}</h3>
        <span className="text-xs text-electricBlue font-mono bg-electricBlue/10 px-2 py-1 rounded">
          {tech}
        </span>
      </div>

      <p style={{ transform: "translateZ(20px)" }} className="font-sora text-sm text-white/60 leading-relaxed">
        &quot;{note}&quot;
      </p>
    </motion.div>
  );
}

export default function ExperimentsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 100, damping: 20 } },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center bg-background px-4 py-32 overflow-hidden perspective-1000">
      
      {/* Background Depth Bleed */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[800px] h-[400px] bg-purpleHighlight/10 blur-[120px] rounded-[100%]" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col items-center gap-16">
        
        {/* Intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
          }}
          className="text-center font-sora text-xl md:text-3xl font-light text-white/80 max-w-2xl leading-relaxed"
        >
          <motion.p variants={textVariants} className="mb-4">
            &quot;Before the job titles, there were experiments.
          </motion.p>
          <motion.p variants={textVariants} className="mb-4">
            I didn&apos;t know what I was building toward.
          </motion.p>
          <motion.p variants={textVariants} className="font-medium text-white shadow-[0_0_10px_#4f8ef7]">
            I just kept building.&quot;
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={containerVariants}
          className="flex flex-col md:flex-row gap-8 perspective-1000"
        >
          <motion.div variants={cardVariants}>
            <ExperimentCard
              icon={Chrome}
              title="Chrome Extension"
              tech="React.js"
              note="An early experiment. The details are hazy now. The curiosity was real."
              badge="GHOST PROJECT"
            />
          </motion.div>
          
          <motion.div variants={cardVariants}>
            <ExperimentCard
              icon={Monitor}
              title="Desktop Application"
              tech="Electron.js"
              note="A native desktop experience. Built before he knew the industry called it that."
              badge="GHOST PROJECT"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}



