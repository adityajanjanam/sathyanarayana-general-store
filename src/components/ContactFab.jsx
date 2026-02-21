import React from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const ContactFab = ({ text, href }) => {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      href={href}
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold hover:scale-110 transition-all active:scale-95"
    >
      <Phone className="w-6 h-6" />
      {text}
    </motion.a>
  );
};

export default ContactFab;
