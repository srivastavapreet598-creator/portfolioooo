"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20
    }
  },
};

const projects = [
  {
    id: 1,
    title: "e-car charging app ui",
    description: "A sleek, intuitive mobile application interface for locating and managing electric vehicle charging stations.",
    year: "2024",
    link: "/sequence/car.jpg",
    image: "/sequence/car.jpg",
  },
  {
    id: 2,
    title: "fintech app ui",
    description: "Modern financial app interfaces centered on wealth management and micro-investments.",
    year: "2023",
    link: "/sequence/Desktop - 3.jpg",
    image: "/sequence/Desktop - 3.jpg",
  },
  {
    id: 3,
    title: "fintech dashboard",
    description: "Real-time trading and analytics dashboard tracking complex asset portfolios.",
    year: "2023",
    link: "/sequence/Frame 4.jpg",
    image: "/sequence/Frame 4.jpg",
  },
  {
    id: 4,
    title: "portfolio ui",
    description: "Personal portfolio layout blending high-end typography with rich interactions.",
    year: "2022",
    link: "/sequence/Portfolio.jpg",
    image: "/sequence/Portfolio.jpg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen bg-[#121212] py-24 px-8 md:px-24 z-20 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold text-white mb-16 tracking-tight">
          Selected Works
        </h2>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.a
              variants={itemVariants}
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block p-6 rounded-2xl overflow-hidden bg-white/[0.02] border border-white/[0.06] backdrop-blur-md transition-all duration-500 hover:bg-white/[0.05] hover:border-cyan-500/30 hover:shadow-[0_0_50px_rgba(34,211,238,0.1)]"
            >
              {/* Subtle hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  {/* Modern project image container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl mb-6 bg-white/[0.02] border border-white/[0.05]">
                    <Image 
                      src={project.image} 
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                  </div>

                  <span className="text-sm font-mono text-neutral-400 mb-2 block">
                    {project.year}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-neutral-400 text-base leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex items-center text-neutral-400 group-hover:text-cyan-400 transition-colors duration-300">
                  <span className="text-sm uppercase tracking-widest font-medium mr-2">View Image</span>
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
