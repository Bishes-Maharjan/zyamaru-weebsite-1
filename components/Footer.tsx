"use client";

export const Footer = () => {
  return (
    <footer className="w-full border-t border-white/10 bg-[#0A0A0A] py-8 px-4 md:px-8">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="font-serif text-xl tracking-wider text-white">
          FRAME <span className="text-[#C9A84C] text-sm ml-2 font-sans tracking-widest uppercase">Studio</span>
        </div>
        
        <div className="flex items-center gap-8">
          {["Instagram", "Vimeo", "LinkedIn"].map((social) => (
            <a 
              key={social}
              href={`#${social.toLowerCase()}`}
              className="text-xs tracking-widest uppercase text-white/50 hover:text-[#C9A84C] transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
