import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ConnectCircle() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Small circles fade in/out
  const smallOpacity = useTransform(scrollYProgress, [0, 0.4, 0.6], [1, 1, 0]);
  const smallScale = useTransform(scrollYProgress, [0, 0.4, 0.6], [1, 1, 0.5]);

  // Final merged circle appears
  const finalOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const finalScale = useTransform(scrollYProgress, [0.55, 1], [0.5, 2]);

  return (
    <section
      ref={sectionRef}
      className="h-[250vh] flex flex-col items-center justify-center bg-black text-white relative"
    >
      {/* Sticky container keeps animation in view */}
      <div className="sticky top-1/2 -translate-y-1/2 flex items-center justify-center w-full h-[600px]">
        
        {/* User Circle */}
        <motion.div
          style={{ opacity: smallOpacity, scale: smallScale }}
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg"
        >
          <motion.span 
            style={{ opacity: smallOpacity }} 
            className="font-semibold text-lg"
          >
            User
          </motion.span>
        </motion.div>

        {/* Creator Circle */}
        <motion.div
          style={{ opacity: smallOpacity, scale: smallScale }}
          className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center shadow-lg"
        >
          <motion.span 
            style={{ opacity: smallOpacity }} 
            className="font-semibold text-lg"
          >
            Creator
          </motion.span>
        </motion.div>

        {/* Investor Circle */}
        <motion.div
          style={{ opacity: smallOpacity, scale: smallScale }}
          className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center shadow-lg"
        >
          <motion.span 
            style={{ opacity: smallOpacity }} 
            className="font-semibold text-lg"
          >
            Investor
          </motion.span>
        </motion.div>

        {/* Final merged circle */}
        <motion.div
          style={{ scale: finalScale, opacity: finalOpacity }}
          className="absolute w-48 h-48 rounded-full bg-gradient-to-r from-blue-400 via-pink-400 to-green-400 flex items-center justify-center shadow-2xl"
        >
          <div className="text-center">
            <div className="text-4xl mb-2">🤝</div>
            <p className="text-xl font-medium">Building Together</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
