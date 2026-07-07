"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Section 1: fades out quickly
  const opacity1 = useTransform(smoothProgress, [0, 0.15], [1, 0]);
  const y1 = useTransform(smoothProgress, [0, 0.2], [0, -100]);
  const blur1 = useTransform(smoothProgress, [0, 0.15], ["blur(0px)", "blur(10px)"]);

  // Section 2: fades in around 25%, out by 45%
  const opacity2 = useTransform(smoothProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);
  const y2 = useTransform(smoothProgress, [0.15, 0.45], [100, -100]);
  const blur2 = useTransform(smoothProgress, [0.15, 0.25, 0.35, 0.45], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  // Section 3: fades in around 55%, out by 75%
  const opacity3 = useTransform(smoothProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);
  const y3 = useTransform(smoothProgress, [0.45, 0.75], [100, -100]);
  const blur3 = useTransform(smoothProgress, [0.45, 0.55, 0.65, 0.75], ["blur(10px)", "blur(0px)", "blur(0px)", "blur(10px)"]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none z-10">
      {/* Sticky container that matches the screen so we can overlay content perfectly */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        
        {/* Top Right Floating Button */}
        <div className="absolute top-8 right-8 z-50 pointer-events-auto">
          <a 
            href="#" 
            className="px-6 py-3 rounded-full border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-md text-white font-medium tracking-widest uppercase text-xs transition-all duration-300 hover:bg-cyan-400/20 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.8)]"
          >
            Download Resume
          </a>
        </div>

        {/* Section 1 */}
        <motion.div 
          style={{ opacity: opacity1, y: y1, filter: blur1 }}
          className="absolute inset-x-0 flex flex-col items-center justify-center text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
            Preet Srivastava
          </h1>
          <p className="text-xl md:text-2xl mt-4 text-neutral-300 font-light tracking-wide">
            Frontend Designer (UI/UX)
          </p>
        </motion.div>

        {/* Section 2 */}
        <motion.div 
          style={{ opacity: opacity2, y: y2, filter: blur2 }}
          className="absolute inset-x-0 flex flex-col items-start justify-center px-8 md:px-24"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white drop-shadow-lg max-w-2xl">
            I build digital <br />
            <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">
              experiences.
            </span>
          </h2>
        </motion.div>

        {/* Section 3 */}
        <motion.div 
          style={{ opacity: opacity3, y: y3, filter: blur3 }}
          className="absolute inset-x-0 flex flex-col items-end justify-center px-8 md:px-24 text-right"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white drop-shadow-lg max-w-2xl">
            Bridging design and engineering.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
