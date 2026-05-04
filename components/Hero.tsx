"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { VideoModal } from "./VideoModal";

export const Hero = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const title = "FRAME".split("");

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden film-grain">
      {/* Background dark gradient / subtle glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="z-10 text-center flex flex-col items-center px-4">
        {/* Animated Title */}
        <h1 className="font-serif text-7xl md:text-[10rem] lg:text-[12rem] leading-none tracking-tight flex overflow-hidden mb-6">
          {title.map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1,
                ease: [0.65, 0, 0.35, 1],
                delay: 1.5 + index * 0.1, // Wait for shutter (1.5s) + stagger
              }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2, ease: "easeOut" }}
          className="text-white/60 text-lg md:text-xl font-light tracking-widest uppercase mb-12 max-w-lg"
        >
          Cinematic Filmmaking & Vision
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 2.5, ease: "easeOut" }}
          onClick={() => setIsVideoOpen(true)}
          className="group flex items-center gap-3 text-sm font-medium tracking-widest uppercase text-[#EDEDED] hover:text-[#C9A84C] transition-colors"
        >
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
            <Play className="w-4 h-4 ml-1 fill-current" />
          </div>
          Watch Showreel
        </motion.button>
      </div>

      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </section>
  );
};
