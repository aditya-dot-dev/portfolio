import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import dynamic from "next/dynamic";

// Load client-only components with ssr:false to prevent crashes
// from lenis (window access) and framer-motion cursor during SSR
const SmoothScrolling = dynamic(() => import("@/components/SmoothScrolling"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: false });

export const metadata: Metadata = {
  title: "Aditya Chauhan — Frontend Engineer & Creative",
  description:
    "A cinematic storytelling portfolio of Aditya Chauhan — Frontend Engineer who bridges high-performance code with creative storytelling.",
  openGraph: {
    title: "Aditya Chauhan — Frontend Engineer & Creative",
    description: "Turning code into experiences. Turning ideas into products. Turning tools into art.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Aditya Chauhan",
              email: "aadityac91@gmail.com",
              url: "https://adityachauhan.dev",
              sameAs: ["https://linkedin.com/in/aditya-dot-dev"],
              jobTitle: "Frontend Engineer",
            }),
          }}
        />
      </head>
      <body className="bg-background text-foreground antialiased noise-bg">
        <SmoothScrolling>
          <CustomCursor />
          <Navbar />
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
