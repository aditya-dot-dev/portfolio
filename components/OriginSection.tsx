"use client";


import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function OriginSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  const textVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" as const } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const years = [
    { year: "2017", label: "BCA Start" },
    { year: "2020", label: "BCA End" },
    { year: "2021", label: "MCA Start" },
    { year: "2023", label: "MCA End" },
  ];

  return (
    <section ref={ref} id="about" className="relative min-h-screen w-full flex items-center bg-background px-4 py-24 md:py-32">
      {/* Abstract background grid */}
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none">
        <svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full text-electricBlue/20 stroke-current drop-shadow-[0_0_15px_rgba(79,142,247,0.5)]">
          <motion.path
            d="M50 0 V150 Q150 200 300 250 T350 400 V600"
            fill="none"
            strokeWidth="2"
            style={{ pathLength }}
          />
          <motion.path
            d="M350 0 V100 Q150 300 100 450 T50 600"
            fill="none"
            strokeWidth="1"
            style={{ pathLength }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-16 md:gap-24 relative z-10">
        
        {/* Timeline Rail */}
        <div className="relative w-full md:w-1/4 pt-8 border-l border-white/10 md:border-transparent">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="flex flex-col gap-12 pl-8 md:pl-0"
          >
            {years.map((item, i) => (
              <motion.div key={i} variants={textVariants} className="relative flex items-center gap-4">
                <div className="absolute -left-10 md:-left-[5rem] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-background border border-electricBlue shadow-[0_0_10px_#4f8ef7] z-10" />
                <div>
                  <h3 className="text-xl md:text-3xl font-clash font-bold text-white/90">{item.year}</h3>
                  <p className="text-sm text-electricBlue font-sora tracking-widest uppercase mt-1">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
          {/* Vertical line specifically for medium & up displays */}
          <div className="hidden md:block absolute left-[-4rem] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-electricBlue/50 to-transparent" />
        </div>

        {/* Text Reveal */}
        <div className="w-full md:w-3/4 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: "-100px" }}
            variants={containerVariants}
            className="space-y-8 font-sora text-lg md:text-2xl text-white/70 font-light leading-relaxed max-w-2xl"
          >
            <motion.p variants={textVariants}>
              It started quietly.
            </motion.p>
            
            <motion.p variants={textVariants}>
              In the corridors of Kurukshetra University —<br/>
              a BCA student who didn&apos;t yet know<br/>
              that code would become my canvas.
            </motion.p>

            <motion.p variants={textVariants}>
              Between lectures, I discovered I could <span className="font-semibold text-white animate-glow-pulse glow-words text-electricBlue drop-shadow-[0_0_10px_rgba(79,142,247,0.8)]">BUILD</span> things<br/>
              that actually ran on a screen.
            </motion.p>

            <motion.p variants={textVariants}>
              That feeling never left me.
            </motion.p>

            <motion.p variants={textVariants}>
              MCA followed. The <span className="text-cyanGlow drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">curiosity</span> deepened.<br/>
              The <span className="text-electricBlue animate-glow-pulse">experiments</span> began.
            </motion.p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}



