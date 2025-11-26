import React from "react";
import { motion } from "framer-motion";

const tech = [
  "Java",
  "Spring Boot",
  "AWS",
  "React",
  "Node.js",
  "Docker",
  "PostgreSQL",
  "GitHub",
  "Unity",
  "C#",
];

const TechMarquee = () => {
  return (
    <div className="overflow-hidden py-6">
      <motion.div
        className="flex gap-6 whitespace-nowrap text-slate-400 text-sm"
        animate={{
          x: ["0%", "-100%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "linear",
        }}
      >
        {[...tech, ...tech].map((t, i) => (
          <div
            key={i}
            className="px-4 py-2 rounded-full border border-slate-700 bg-slate-900/60 shadow-soft-lg hover:text-white hover:border-primary-500 transition"
          >
            {t}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TechMarquee;
