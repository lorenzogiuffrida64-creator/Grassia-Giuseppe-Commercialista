
import React from "react";
import { motion } from "framer-motion";
import { Testimonial } from "../types";

interface TestimonialsColumnProps {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}

export const TestimonialsColumn: React.FC<TestimonialsColumnProps> = ({
  className,
  testimonials,
  duration = 15,
}) => {
  return (
    <div className={`${className} h-[850px] overflow-hidden relative group w-full flex justify-center`}>
      <motion.div
        animate={{
          y: ["0%", "-100%"],
        }}
        transition={{
          duration: duration * 2,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-12 gpu will-change-transform"
        style={{
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transformStyle: 'preserve-3d'
        }}
      >
        {[0, 1].map((setIndex) => (
          <div key={`set-${setIndex}`} className="flex flex-col gap-12 pb-12">
            {testimonials.map(({ text, image, name, role }, i) => (
              <div
                className="p-8 sm:p-10 rounded-[3.5rem] border border-slate-100 bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.06),0_10px_30px_-15px_rgba(59,130,246,0.08)] max-w-[380px] w-full transition-[transform,box-shadow] duration-200 hover:scale-[1.03] hover:duration-300 hover:shadow-[0_40px_80px_-20px_rgba(59,130,246,0.15),0_20px_40px_-15px_rgba(15,23,42,0.04)] flex flex-col justify-between gpu"
                key={`testimonial-${setIndex}-${i}`}
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="text-slate-600 italic leading-relaxed font-serif-italic text-lg sm:text-xl mb-10 min-h-[120px]">
                  "{text}"
                </div>
                <div className="flex items-center gap-5 mt-auto">
                  <div className="h-14 w-14 shrink-0 rounded-full overflow-hidden border-2 border-white shadow-lg bg-slate-100">
                    <img
                      width={56}
                      height={56}
                      src={image}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <div className="font-bold text-slate-900 tracking-tight leading-tight text-base sm:text-lg">
                      {name}
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-black text-blue-600 uppercase tracking-widest mt-1 opacity-80 leading-tight">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
      {/* Masking gradients adjusted for white background fade */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-white via-transparent to-transparent pointer-events-none z-10 gpu" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none z-10 gpu" />
    </div>
  );
};
