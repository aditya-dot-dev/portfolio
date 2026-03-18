"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Award } from "lucide-react";
import { useRef } from "react";

export default function CreativeSideSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const topBarY = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], ["-100%", "0%", "0%", "-100%"]);
  const bottomBarY = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], ["100%", "0%", "0%", "100%"]);
  
  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 0.5 } },
  };

  return (
    <section ref={containerRef} className="relative min-h-[120vh] w-full flex flex-col justify-center bg-background px-4 py-32 overflow-hidden z-20">
      
      {/* Cinematic Letterbox Bars */}
      <motion.div style={{ y: topBarY }} className="fixed top-0 left-0 w-full h-[15vh] bg-black z-50 pointer-events-none" />
      <motion.div style={{ y: bottomBarY }} className="fixed bottom-0 left-0 w-full h-[15vh] bg-black z-50 pointer-events-none" />

      {/* Frame UI & Grain */}
      <div className="absolute inset-0 z-0 film-grain opacity-20 bg-cover bg-center pointer-events-none mix-blend-overlay" />
      <div className="absolute inset-4 md:inset-8 border border-white/5 pointer-events-none z-10" />
      
      <div className="absolute top-8 left-8 w-8 h-8 md:w-16 md:h-16 border-t-2 border-l-2 border-warmAmber/40 z-10" />
      <div className="absolute top-8 right-8 w-8 h-8 md:w-16 md:h-16 border-t-2 border-r-2 border-warmAmber/40 z-10" />
      <div className="absolute bottom-8 left-8 w-8 h-8 md:w-16 md:h-16 border-b-2 border-l-2 border-warmAmber/40 z-10" />
      <div className="absolute bottom-8 right-8 w-8 h-8 md:w-16 md:h-16 border-b-2 border-r-2 border-warmAmber/40 z-10" />

      {/* Warm Spotlight */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        whileInView={{ x: "100%", opacity: [0, 0.4, 0] }}
        viewport={{ once: false, margin: "0px" }}
        transition={{ duration: 5, ease: "easeInOut" }}
        className="absolute top-0 bottom-0 w-[400px] bg-gradient-to-r from-transparent via-warmAmber/20 to-transparent blur-[80px] z-0 pointer-events-none transform -skew-x-12"
      />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purpleHighlight/10 blur-[150px] z-0" />

      <div className="max-w-4xl mx-auto relative z-20 flex flex-col gap-16 md:gap-32">
        
        {/* Story Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={containerVariants}
          className="text-center font-sora text-xl md:text-3xl text-white/80 font-light leading-relaxed flex flex-col gap-12"
        >
          <motion.p variants={textVariants} className="text-warmAmber italic">
            &quot;But here&apos;s what the resume doesn&apos;t show.&quot;
          </motion.p>
          
          <motion.div variants={textVariants} className="space-y-4">
            <p>Not everything ships as code.</p>
            <p>Some things ship as stories.</p>
            <p>As frames. As angles.</p>
            <p className="font-semibold text-white drop-shadow-[0_0_10px_rgba(245,166,35,0.4)]">As the moment when a reel makes someone stop scrolling.</p>
          </motion.div>
          
          <motion.div variants={textVariants} className="space-y-4">
            <p>I stepped in front of the camera.</p>
            <p>I guided the frame. Directed the angle. Felt the energy of a set.</p>
          </motion.div>
          
          <motion.p variants={textVariants}>
            And then — at the company&apos;s annual function —<br/>
            they called my name.
          </motion.p>
        </motion.div>

        {/* Award Reveal */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-30px" }}
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2, ease: "circOut" } },
          }}
          className="flex flex-col items-center justify-center p-12 bg-white/[0.02] border border-warmAmber/20 rounded-3xl backdrop-blur-md relative overflow-hidden group hover:border-warmAmber/50 hover:bg-white/[0.04] transition-all duration-700"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-warmAmber/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <Award className="w-24 h-24 text-warmAmber mb-6 drop-shadow-[0_0_25px_#f5a623] group-hover:scale-110 transition-transform duration-700" strokeWidth={1.5} />
          
          <h3 className="text-3xl md:text-5xl font-clash font-bold text-white tracking-widest text-center">
            SCREEN SENSATION AWARD
          </h3>
          <p className="font-sora text-sm md:text-lg text-warmAmber uppercase tracking-[0.3em] mt-4 mb-8 text-center text-opacity-80">
            Annual Company Recognition · Trigvent Solutions
          </p>
          
          <div className="py-4 border-t border-white/10 w-full text-center">
            <p className="font-sora italic text-white/50 text-xl font-light">
              &quot;For bringing the screen to life.&quot;
            </p>
          </div>
        </motion.div>

        {/* Closing Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, delay: 3 }}
          className="text-center font-clash text-2xl md:text-4xl text-white font-medium drop-shadow-xl"
        >
          <p className="mb-2">&quot;I&apos;m not just a frontend engineer.</p>
          <p className="text-warmAmber">I&apos;m someone who understands story.&quot;</p>
        </motion.div>

      </div>
    </section>
  );
}



