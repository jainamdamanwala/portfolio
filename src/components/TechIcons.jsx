import React from 'react';
import { motion } from 'framer-motion';

const icons = [
  { name: 'Java', icon: '☕' },
  { name: 'Spring Boot', icon: '🌿' },
  { name: 'AWS', icon: '☁️' },
  { name: 'React', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Docker', icon: '🐳' },
  { name: 'PostgreSQL', icon: '🐘' },
];

const TechIcons = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="section-container mt-10 flex flex-wrap justify-center gap-4"
    >
      {icons.map((stack) => (
        <motion.div
          key={stack.name}
          whileHover={{ scale: 1.15 }}
          className="flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-4 py-2 text-sm shadow-lg"
        >
          <span>{stack.icon}</span>
          <span className="text-slate-200">{stack.name}</span>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default TechIcons;
