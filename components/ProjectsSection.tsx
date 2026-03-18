"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";

const projects = [
  {
    title: "Auction Listing Platform",
    tags: ["Next.js", "Redux", "Stripe", "Pusher", "Tailwind CSS"],
    story: "Real-time bids. Live auctions. UI that holds steady during the storm.",
    challenge: "High-frequency state updates without re-render chaos",
    direction: -1, // from left
  },
  {
    title: "Influencer-Brand Collaboration System",
    tags: ["Next.js", "Zustand", "shadcn/ui", "Tailwind CSS"],
    story: "One platform. Multiple user types. Each with their own world.",
    challenge: "Role-based dashboards and campaign creation flows",
    direction: 1, // from right
  },
  {
    title: "Book Quiz Web App",
    tags: ["Next.js", "Supabase", "Tailwind CSS", "shadcn/ui"],
    story: "Timed quizzes. Live leaderboards. The thrill of the clock.",
    challenge: "Real-time leaderboard with Supabase auth",
    direction: -1, // from left
  },
];

function ProjectCard({ project, index }: { project: { title: string; tags: string[]; story: string; challenge: string; direction: number }; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 28 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 28 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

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
      initial={{ opacity: 0, x: project.direction * 100, z: -200 }}
      whileInView={{ opacity: 1, x: 0, z: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ type: "spring", stiffness: 100, damping: 20, delay: index * 0.1 }}
      className={`relative w-full max-w-4xl mx-auto flex perspective-1000 ${
        index % 2 === 0 ? "justify-start" : "justify-end"
      }`}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative w-full md:w-3/4 p-8 md:p-12 rounded-[2rem] bg-white/[0.03] backdrop-blur-[16px] border border-white/[0.07] overflow-hidden transition-colors duration-500 hover:border-cyanGlow/60 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] z-20"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyanGlow/0 to-transparent group-hover:from-cyanGlow/5 transition-colors duration-500 pointer-events-none" />

        <div style={{ transform: "translateZ(30px)" }} className="flex justify-between items-start mb-6">
          <h3 className="text-3xl md:text-5xl font-clash font-bold text-white tracking-tight">
            {project.title}
          </h3>
          <div className="px-[10px] py-[4px] rounded-[20px] bg-white/[0.05] border border-white/10 shrink-0 flex items-center gap-1.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            <span className="text-[12px] font-sora text-[#888888] tracking-wide">Client Project · Confidential</span>
          </div>
        </div>

        <div style={{ transform: "translateZ(20px)" }} className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag: string, i: number) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-white/5 text-white/50 border border-white/5 group-hover:border-cyanGlow/30 group-hover:text-cyanGlow/80 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{ transform: "translateZ(40px)" }} className="space-y-6">
          <p className="text-xl md:text-2xl font-sora font-light text-white/80 leading-relaxed max-w-2xl">
            &quot;{project.story}&quot;
          </p>
          
          <div className="border-l-2 border-electricBlue pl-4 py-1 bg-gradient-to-r from-electricBlue/10 to-transparent">
            <p className="text-xs uppercase tracking-widest text-electricBlue/60 font-sora font-semibold">Key Challenge Handled</p>
            <p className="text-sm md:text-base font-sora text-white/90 mt-1">{project.challenge}</p>
          </div>
        </div>

      </motion.div>
      
      {/* Background staggered layer for depth */}
      <div 
        className="absolute w-2/3 h-full bg-white/[0.01] rounded-[2rem] border border-white/[0.02] transform -translate-y-4 shadow-xl pointer-events-none z-10" 
        style={index % 2 === 0 ? { left: '1rem', right: 'auto' } : { right: '1rem', left: 'auto' }}
      />
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative w-full bg-background px-4 py-32 md:py-48 overflow-hidden z-10">
      <div className="relative max-w-7xl mx-auto w-full flex flex-col gap-32">
        {/* SECTION LABEL */}
        <div className="flex flex-col items-center justify-center text-center -mb-16 space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-sora text-white/50 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
            PROFESSIONAL WORK
          </span>
          <h2 className="text-4xl md:text-5xl font-clash font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Built for Real Clients
          </h2>
          <p className="font-sora text-sm md:text-base text-white/60 max-w-xl mx-auto font-light">
            These projects are live in production, serving real users — confidential by nature.
          </p>
        </div>

        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}



