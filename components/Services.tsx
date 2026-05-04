"use client";

import { motion } from "framer-motion";
import { Camera, Film, Palette, Video } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Direction",
    description: "Crafting compelling narratives with a visionary approach to visual storytelling.",
    icon: Video,
  },
  {
    id: 2,
    title: "Cinematography",
    description: "Painting with light to capture evocative imagery that elevates your message.",
    icon: Camera,
  },
  {
    id: 3,
    title: "Post-Production",
    description: "Meticulous editing and sound design to bring the final piece to life.",
    icon: Film,
  },
  {
    id: 4,
    title: "Color Grading",
    description: "Establishing mood and atmosphere through precise color manipulation.",
    icon: Palette,
  },
];

export const Services = () => {
  return (
    <section className="py-32 px-4 md:px-8 bg-[#050505] relative w-full" id="services">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center md:text-left"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#EDEDED] mb-4">Our Expertise</h2>
          <div className="w-12 h-[1px] bg-[#C9A84C] mx-auto md:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                className="flex flex-col items-center text-center md:items-start md:text-left group"
              >
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#C9A84C] group-hover:bg-[#C9A84C]/5 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-white/70 group-hover:text-[#C9A84C] transition-colors duration-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif text-white mb-3 tracking-wide">{service.title}</h3>
                <p className="text-white/50 font-light leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
