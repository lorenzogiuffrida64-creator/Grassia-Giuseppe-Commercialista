
import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Use springs for much smoother parallax transitions
  const springConfig = { damping: 40, stiffness: 150, mass: 1 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  const y1 = useTransform(smoothProgress, [0, 1], [0, -150]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, 100]);
  const y3 = useTransform(smoothProgress, [0, 1], [0, -80]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        style={{ y: y1 }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.4, 0.3],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-[80px] gpu"
      />
      <motion.div
        style={{ y: y2 }}
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.2, 0.3, 0.2],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[30%] -right-[10%] w-[60%] h-[60%] bg-indigo-50 rounded-full blur-[100px] gpu"
      />
      <motion.div
        style={{ y: y3 }}
        animate={{
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-0 left-[20%] w-[40%] h-[40%] bg-sky-100 rounded-full blur-[80px] gpu"
      />
    </div>
  );
};

export default AnimatedBackground;
