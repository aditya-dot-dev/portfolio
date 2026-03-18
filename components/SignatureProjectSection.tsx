"use client";

import { motion } from "framer-motion";
import { User, Store, Bike, Settings } from "lucide-react";
import React from "react";

const roleCards = [
  {
    role: "USER",
    icon: User,
    color: "electricBlue",
    shadow: "rgba(79,142,247,0.3)",
    direction: { y: -100, x: 0 },
    content: "Browse restaurants · Place orders · Pay with Stripe · Track delivery",
  },
  {
    role: "RESTAURANT",
    icon: Store,
    color: "cyanGlow",
    shadow: "rgba(34,211,238,0.3)",
    direction: { y: 0, x: 100 },
    content: "Manage menu · Accept & reject orders · Update preparation status",
  },
  {
    role: "DELIVERY",
    icon: Bike,
    color: "purpleHighlight",
    shadow: "rgba(167,139,250,0.3)",
    direction: { y: 100, x: 0 },
    content: "Accept delivery requests · Update live location · Mark delivered",
  },
  {
    role: "ADMIN",
    icon: Settings,
    color: "warmAmber",
    shadow: "rgba(245,166,35,0.3)",
    direction: { y: 0, x: -100 },
    content: "Full platform control · User management · Analytics · Settings",
  },
];

function RoleCard({ role, icon: Icon, color, content, index }: { role: string; icon: React.ComponentType<{ className?: string }>; color: string; shadow?: string; direction?: { x: number; y: number }; content: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-50px" }}
      transition={{ type: "spring", stiffness: 80, damping: 18, delay: index * 0.15 }}
      className={`group relative p-8 bg-white/[0.02] backdrop-blur-[16px] rounded-2xl border-l-[3px] border hover:-translate-y-2 transition-transform duration-500`}
      style={{
        borderColor: `rgba(255,255,255,0.05)`,
        borderLeftColor: role === "USER" ? "#4f8ef7" : role === "RESTAURANT" ? "#22d3ee" : role === "DELIVERY" ? "#a78bfa" : "#f5a623",
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{ backgroundColor: `var(--${color})`, mixBlendMode: 'screen' }}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:shadow-[0_0_20px_var(--${color})] transition-shadow duration-500`}>
          <Icon className="w-6 h-6 text-white/80 group-hover:rotate-180 transition-transform duration-700 ease-in-out" />
        </div>
        <h4 className="text-sm md:text-xl font-sora font-semibold tracking-widest uppercase text-white">
          [{role}]
        </h4>
      </div>
      
      <p className="font-sora text-white/60 text-sm md:text-base leading-relaxed group-hover:text-white/80 transition-colors">
        {content}
      </p>
    </motion.div>
  );
}

export default function SignatureProjectSection() {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } },
  };

  return (
    <section id="signature-project" className="relative min-h-[150vh] w-full flex flex-col justify-center items-center bg-background px-4 py-32 overflow-hidden z-20">
      
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center gap-24 relative z-10">
        
        {/* Intro Text */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          variants={textVariants}
          className="text-center font-sora text-xl md:text-3xl text-white/50 font-light leading-relaxed flex flex-col gap-8 max-w-3xl"
        >
          <motion.p variants={textVariants}>&quot;Some projects are assignments.&quot;</motion.p>
          <motion.p variants={textVariants} className="text-white font-medium drop-shadow-[0_0_15px_#ffffff]">&quot;This one was a statement.&quot;</motion.p>
          <motion.p variants={textVariants} className="h-4" /> {/* Empty line break spacer */}
          <motion.p variants={textVariants}>&quot;I built it end-to-end. Alone.&quot;</motion.p>
          <motion.p variants={textVariants}>&quot;Frontend to backend. Idea to deployment.&quot;</motion.p>
          <motion.p variants={textVariants} className="text-cyanGlow drop-shadow-[0_0_10px_#22d3ee]">&quot;Powered entirely by AI tools.&quot;</motion.p>
        </motion.div>

        {/* Project Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, delay: 1 }}
          className="w-full text-center mt-12 mb-8 bg-gradient-to-b from-white/5 to-transparent p-12 rounded-t-[3rem] border border-b-0 border-white/5"
        >
          <h2 className="text-4xl md:text-7xl font-clash font-bold text-transparent bg-clip-text bg-gradient-to-r from-electricBlue via-white to-electricBlue tracking-tight mb-6">
            FOOD DELIVERY PLATFORM
          </h2>
          <p className="text-lg md:text-2xl font-sora text-white/70 italic max-w-2xl mx-auto mb-12">
            &quot;A full-stack Swiggy-like app — built solo using AI orchestration&quot;
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 flex-wrap text-sm md:text-base font-mono">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-white/40 uppercase">Tech:</span>
              {["Next.js", "Supabase", "Stripe", "Tailwind CSS", "TypeScript"].map(tech => (
                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/70">{tech}</span>
              ))}
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-electricBlue/50 uppercase">AI:</span>
              <span className="text-electricBlue font-bold drop-shadow-[0_0_8px_#4f8ef7]">Loveable · Antigravity · Cursor</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-white/40 uppercase">Deployed on:</span>
              <span className="px-4 py-1.5 bg-black rounded border border-white/20 flex items-center gap-2">
                <svg width="15" height="15" viewBox="0 0 76 65" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z" fill="white"/></svg>
                Vercel
              </span>
            </div>
          </div>
          
          <div className="mt-8">
            <a
              href="https://foodie-go-frontend.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#4f8ef7] hover:underline flex items-center justify-center gap-1.5 font-sora"
            >
              → View Live App
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
        </motion.div>

        {/* Role Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative pb-24 border-b border-white/5">
          {roleCards.map((card, i) => (
            <RoleCard key={card.role} index={i} {...card} />
          ))}
          
        </div>

        {/* Closing Callout */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center font-clash text-3xl md:text-5xl border-t border-b border-white/5 py-12 md:py-24 w-full bg-gradient-to-r from-transparent via-white/[0.02] to-transparent"
        >
          <p className="text-white font-bold mb-4">
            One developer. Four user roles.
          </p>
          <p className="text-white/70 mb-8">
            Full payment flow. Fully deployed.
          </p>
          
          <p className="text-electricBlue drop-shadow-[0_0_15px_#4f8ef7] font-medium tracking-wide">
            &quot;This is what AI-augmented engineering looks like.&quot;
          </p>
        </motion.div>

      </div>
    </section>
  );
}



