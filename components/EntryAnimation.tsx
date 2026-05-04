"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const EntryAnimation = () => {
  const [animationComplete, setAnimationComplete] = useState(false);
  const [playSound, setPlaySound] = useState(false);

  useEffect(() => {
    // Prevent scrolling while animation runs
    document.body.style.overflow = "hidden";
    
    // Play sound right when panels meet
    const timer = setTimeout(() => {
      setPlaySound(true);
      // If we had a local sound file, we would play it here
      // const audio = new Audio('/snap.mp3');
      // audio.play().catch(e => console.log('Audio autoplay blocked', e));
    }, 400); // 0.4s is when they meet

    const completeTimer = setTimeout(() => {
      setAnimationComplete(true);
      document.body.style.overflow = "auto";
      document.body.style.overflowX = "hidden";
    }, 1800); // Wait for the whole sequence

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
      document.body.style.overflow = "auto";
      document.body.style.overflowX = "hidden";
    };
  }, []);

  if (animationComplete) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex flex-col">
      {/* Top Panel */}
      <motion.div
        className="h-1/2 w-full bg-[#050505] origin-bottom"
        initial={{ y: "-100%" }}
        animate={{ y: ["-100%", "0%", "0%", "-100%"] }}
        transition={{
          duration: 1.5,
          times: [0, 0.25, 0.45, 1],
          ease: [0.65, 0, 0.35, 1], // Cinematic ease (custom easeInOut)
        }}
      />
      
      {/* Middle Snap Line Effect */}
      <motion.div 
        className="absolute top-1/2 left-0 w-full h-[2px] bg-[#C9A84C] z-[101]"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ 
          scaleX: [0, 1, 1, 0],
          opacity: [0, 1, 1, 0] 
        }}
        transition={{
          duration: 1.5,
          times: [0, 0.25, 0.45, 1],
          ease: [0.65, 0, 0.35, 1],
        }}
      />

      {/* Bottom Panel */}
      <motion.div
        className="h-1/2 w-full bg-[#050505] origin-top"
        initial={{ y: "100%" }}
        animate={{ y: ["100%", "0%", "0%", "100%"] }}
        transition={{
          duration: 1.5,
          times: [0, 0.25, 0.45, 1],
          ease: [0.65, 0, 0.35, 1],
        }}
      />
    </div>
  );
};
