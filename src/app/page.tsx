"use client";

import { useState } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  const [progress, setProgress] = useState(0);
  return (
    <main className="w-full bg-[#121212]" id="home">
      <Loader progress={progress} />
      <Navbar />
      
      {/* 
        This relative container holds the 500vh ScrollyCanvas and the Overlay.
        They share the scroll area so the parallax works flawlessly with the canvas frames.
      */}
      <div className="relative">
        <ScrollyCanvas onProgress={setProgress} />
        <Overlay />
      </div>

      {/* 
        Projects section appears after scrolling past the 500vh container.
      */}
      <Projects />

      {/* 
        About Me section 
      */}
      <About />

      {/* Footer */}
      <Footer />
    </main>
  );
}
