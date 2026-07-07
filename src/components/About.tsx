"use client";
import { motion, Variants } from "framer-motion";
import { Poppins } from "next/font/google";
import Image from "next/image";

const poppins = Poppins({ weight: ["400", "600", "700"], subsets: ["latin"] });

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
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring" as const, stiffness: 100, damping: 20 }
  },
};

const tools = ["VS Code", "Figma"];
const aiTools = [
  "Antigravity by Google", 
  "Stitch by Google", 
  "Figma Make AI", 
  "Whisk by Google", 
  "Lovable AI", 
  "ChatGPT", 
  "Nano Banana"
];

const certificates = [
  {
    title: "Certificate 1",
    issuer: "Coursera",
    image: "/sequence/cert1.png",
    link: "https://www.coursera.org/account/accomplishments/verify/H5APFBP9QT4H",
  },
  {
    title: "Certificate 2",
    issuer: "Wingspan",
    image: "/sequence/cert2.png",
    link: "https://verify.onwingspan.com/",
  },
];

const certItemVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 20 },
  },
};

export default function About() {
  return (
    <section id="about" className="bg-[#121212] py-24 px-8 md:px-24 z-20 relative">
      <div className="max-w-6xl mx-auto w-full">
        {/* Top Row: Photo + Info */}
        <motion.div 
          className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center lg:items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Photo Area - Reduced size and properly aligned */}
          <motion.div variants={itemVariants} className="w-full max-w-xs shrink-0 relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex items-center justify-center">
            <Image 
              src="/sequence/profilee.jpg" 
              alt="Preet Srivastava Portfolio Photo" 
              fill
              className="object-cover z-10" 
            />
          </motion.div>

          {/* About Content Area */}
          <motion.div variants={itemVariants} className="flex-1 flex flex-col justify-center">
            <h2 className={`${poppins.className} text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight`}>
              About Me
            </h2>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex-1 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm transition-all hover:bg-white/[0.05]">
                <span className={`${poppins.className} text-cyan-400 font-bold text-3xl block mb-1`}>Fresher</span>
                <span className="text-neutral-400 text-sm uppercase tracking-widest">Experience</span>
              </div>
              <div className="flex-1 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm transition-all hover:bg-white/[0.05]">
                <span className={`${poppins.className} text-cyan-400 font-bold text-3xl block mb-1`}>50+</span>
                <span className="text-neutral-400 text-sm uppercase tracking-widest">Projects (UI & Web Dev)</span>
              </div>
            </div>

            {/* Core Tools */}
            <div className="mb-10">
              <h3 className={`${poppins.className} text-white text-lg font-semibold mb-4`}>Core Tools</h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span key={tool} className="px-5 py-2 rounded-full border border-white/10 bg-white/5 text-neutral-300 text-sm font-medium hover:border-cyan-400/50 hover:text-white transition-colors">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* AI Tools */}
            <div>
              <h3 className={`${poppins.className} text-white text-lg font-semibold mb-4`}>AI-Based Tools</h3>
              <div className="flex flex-wrap gap-3">
                {aiTools.map((tool) => (
                  <span key={tool} className="px-5 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-200 text-sm font-medium hover:bg-cyan-500/10 hover:border-cyan-400 transition-colors shadow-[0_0_10px_rgba(34,211,238,0.05)]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </motion.div>

        {/* Certificates Section */}
        <motion.div
          className="mt-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Section Title */}
          <motion.div variants={itemVariants} className="mb-12 flex items-center gap-6">
            <h3 className={`${poppins.className} text-3xl md:text-4xl font-bold text-white tracking-tight`}>
              My Certificates
            </h3>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
          </motion.div>

          {/* Certificate Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                variants={certItemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] cursor-pointer block"
              >
                {/* Certificate Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02]">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-60" />
                </div>

                {/* Certificate Info */}
                <div className="p-5">
                  <h4 className={`${poppins.className} text-white font-semibold text-base mb-1 group-hover:text-cyan-400 transition-colors`}>
                    {cert.title}
                  </h4>
                  <p className="text-neutral-500 text-xs uppercase tracking-widest">
                    {cert.issuer}
                  </p>
                </div>

                {/* Corner glow accent */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
