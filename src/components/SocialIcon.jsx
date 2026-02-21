import React from 'react';
import { motion } from 'framer-motion';

const SocialIcon = ({ href, icon: Icon, color }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noreferrer"
    whileHover={{ scale: 1.08, y: -4 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
    className={`group relative w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg ring-1 ring-white/30 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:ring-white/60`}
  >
    <span className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <Icon className="relative z-10 w-5 h-5 drop-shadow-sm" />
  </motion.a>
);

export default SocialIcon;
