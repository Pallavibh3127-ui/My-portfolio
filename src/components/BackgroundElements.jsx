import React from 'react';
import { motion } from 'framer-motion';
import { Book, Edit2, Code } from 'lucide-react';

export default function BackgroundElements() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '15%', left: '10%', opacity: 0.05, color: 'var(--text-main)' }}
      >
        <Book size={120} strokeWidth={1} />
      </motion.div>
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '50%', right: '15%', opacity: 0.05, color: 'var(--text-main)' }}
      >
        <Edit2 size={100} strokeWidth={1} />
      </motion.div>
      <motion.div
        animate={{ y: [0, -40, 0], rotate: [0, 20, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ position: 'absolute', top: '80%', left: '25%', opacity: 0.05, color: 'var(--text-main)' }}
      >
        <Code size={150} strokeWidth={1} />
      </motion.div>
    </div>
  );
}
