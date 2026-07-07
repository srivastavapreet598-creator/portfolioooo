"use client";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "My Project", href: "#projects" },
  { name: "About Me", href: "#about" },
  { name: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 1.5 }}
      className="fixed top-0 inset-x-0 z-[100] pointer-events-none h-24"
    >
      <div className="absolute top-8 left-8 text-white font-bold text-2xl tracking-tighter pointer-events-auto">
        PS.
      </div>

      <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 px-8 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-md pointer-events-auto shadow-lg">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-xs font-medium uppercase tracking-widest text-neutral-300 transition-all duration-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            {link.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
