"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const team = [
  { name: "Julian Vance", role: "Director" },
  { name: "Elena Rostova", role: "Director of Photography" },
  { name: "Marcus Thorne", role: "Lead Colorist" },
];

export const About = () => {
  return (
    <section className="w-full relative bg-[#0A0A0A]" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left Side: Dramatic Image */}
        <div className="relative h-[60vh] lg:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-[#050505] z-0" />
          <Image
            src="https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2000&auto=format&fit=crop"
            alt="Cinematographer on set"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent opacity-80" />
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col justify-center px-6 py-20 lg:p-24 xl:p-32 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-[#EDEDED] mb-8">The Studio</h2>
            <div className="w-12 h-[1px] bg-[#C9A84C] mb-8" />
            
            <p className="text-white/70 font-light leading-relaxed text-lg mb-16">
              FRAME was founded on the belief that every story deserves to be told with uncompromising visual excellence. 
              We are a collective of filmmakers, visionaries, and technical perfectionists dedicated to crafting 
              cinematic experiences that linger long after the screen goes dark. 
              From the initial spark of an idea to the final color grade, we shape light and shadow into emotion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-sm font-medium tracking-widest uppercase text-[#C9A84C] mb-8">Key Collaborators</h3>
            <div className="flex flex-col gap-6">
              {team.map((member, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="group flex items-center justify-between border-b border-white/10 pb-6 hover:border-[#C9A84C]/50 transition-colors"
                >
                  <span className="font-serif text-2xl text-white group-hover:text-[#C9A84C] transition-colors">{member.name}</span>
                  <span className="text-white/50 text-sm font-light uppercase tracking-wider">{member.role}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
