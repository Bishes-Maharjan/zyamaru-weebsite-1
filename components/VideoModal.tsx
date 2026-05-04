"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal = ({ isOpen, onClose }: VideoModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-12"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full max-w-6xl aspect-video bg-[#111] border border-white/10 rounded-lg overflow-hidden relative flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-white/50 mb-2 font-mono text-sm tracking-widest uppercase">Video Placeholder</p>
              <p className="font-serif text-2xl text-white">Showreel would play here.</p>
            </div>
            {/* Real implementation would use: */}
            {/* <iframe src="https://player.vimeo.com/video/your-id" className="absolute inset-0 w-full h-full" allow="autoplay; fullscreen; picture-in-picture" /> */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
