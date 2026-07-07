"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ progress }: { progress: number }) {
  return (
    <AnimatePresence>
      {progress < 100 && (
        <motion.div
          key="loader"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
        >
          <div className="text-white/50 text-sm tracking-widest uppercase mb-4">
            Loading Experience
          </div>
          <div className="relative text-white text-7xl md:text-9xl font-bold tracking-tighter mix-blend-difference">
            {progress}
            <span className="text-4xl md:text-6xl text-white/40">%</span>
          </div>
          <div className="absolute bottom-12 md:bottom-24 left-1/2 -translate-x-1/2 w-64 md:w-96 h-[2px] bg-white/10 overflow-hidden">
            <motion.div 
              className="h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
