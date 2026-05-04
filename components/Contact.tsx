"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Contact = () => {
  return (
    <section className="relative py-32 px-4 md:px-8 bg-[#050505] w-full overflow-hidden" id="contact">
      {/* Ambient Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none overflow-hidden z-0">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.03 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="font-sans font-bold text-[10vw] leading-none whitespace-nowrap text-white"
        >
          HELLO@FRAME.STUDIO
        </motion.h2>
      </div>

      <div className="relative z-10 max-w-[800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl text-[#EDEDED] mb-4">Start a Project</h2>
          <div className="w-12 h-[1px] bg-[#C9A84C] mx-auto mb-6" />
          <p className="text-white/50 font-light max-w-md mx-auto">
            Tell us about your vision. We're currently taking on select projects for the upcoming quarter.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative group">
              <input 
                type="text" 
                id="name"
                required
                className="w-full bg-transparent border-b border-white/20 py-4 px-0 text-white placeholder-transparent focus:outline-none focus:border-[#C9A84C] peer transition-colors"
                placeholder="Name"
              />
              <label 
                htmlFor="name" 
                className="absolute left-0 top-4 text-white/40 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-[#C9A84C] uppercase tracking-wider cursor-text"
              >
                Name
              </label>
            </div>
            
            <div className="relative group">
              <input 
                type="email" 
                id="email"
                required
                className="w-full bg-transparent border-b border-white/20 py-4 px-0 text-white placeholder-transparent focus:outline-none focus:border-[#C9A84C] peer transition-colors"
                placeholder="Email"
              />
              <label 
                htmlFor="email" 
                className="absolute left-0 top-4 text-white/40 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-[#C9A84C] uppercase tracking-wider cursor-text"
              >
                Email
              </label>
            </div>
          </div>

          <div className="relative group">
            <textarea 
              id="message"
              required
              rows={4}
              className="w-full bg-transparent border-b border-white/20 py-4 px-0 text-white placeholder-transparent focus:outline-none focus:border-[#C9A84C] peer transition-colors resize-none"
              placeholder="Message"
            />
            <label 
              htmlFor="message" 
              className="absolute left-0 top-4 text-white/40 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-xs peer-focus:text-[#C9A84C] uppercase tracking-wider cursor-text"
            >
              Message Details
            </label>
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              type="submit"
              className="group flex items-center gap-4 text-sm font-medium tracking-widest uppercase text-[#EDEDED] hover:text-[#C9A84C] transition-colors"
            >
              Submit Request
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#C9A84C] transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};
