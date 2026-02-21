import React from 'react';
import { motion } from 'framer-motion';

const FooterLink = ({ href, text }) => (
  <motion.a
    href={href}
    whileHover={{ x: 4 }}
    className="block text-white/70 hover:text-white transition-all duration-300 font-medium relative group"
  >
    <span className="relative z-10">{text}</span>
    <div className="absolute inset-0 bg-sun/10 rounded-lg scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
  </motion.a>
);

export default FooterLink;
