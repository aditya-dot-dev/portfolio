import dynamic from "next/dynamic";

// Dynamically import all sections with ssr:false so Three.js/R3F
// modules are NEVER evaluated during the server-side render pass.
const AllSections = dynamic(() => import("@/components/AllSections"), {
  ssr: false,
  loading: () => (
    <div className="w-full min-h-screen bg-[#07070f] flex items-center justify-center">
      <span className="text-white/20 text-sm font-mono tracking-widest animate-pulse">Loading…</span>
    </div>
  ),
});

export default function Home() {
  return (
    <main className="w-full flex-col min-h-screen">
      <AllSections />
    </main>
  );
}
