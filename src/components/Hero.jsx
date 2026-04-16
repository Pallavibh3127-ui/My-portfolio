import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="hero" className="section-padding" style={{ 
      minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative'
    }}>
      <motion.div 
        style={{ flex: 1, position: 'relative', zIndex: 10 }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ display: 'inline-block', marginBottom: '1.5rem' }}
          >
            <span style={{ 
              background: 'var(--pill-bg)', padding: '0.5rem 1rem', borderRadius: '20px', 
              fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-1)', letterSpacing: '0.05em',
              border: '1px solid var(--border-color)', display: 'inline-block'
            }}>
              Welcome to my space
            </span>
          </motion.div>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 700, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-0.03em' }}
        >
          Hi, I'm <span className="gradient-text">Pallavi BH</span><br/>
          Data Science Student
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '540px', lineHeight: 1.6 }}
        >
          Transforming raw data into meaningful business solutions. Passionate about analytics, backend architecture, and predictive modeling building high-end applications.
        </motion.p>
        
        <motion.div
          variants={itemVariants}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
        >
          <a href="#about" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--text-main)', color: 'var(--bg-color)', padding: '1rem 1.75rem',
            borderRadius: '30px', fontWeight: 500, fontSize: '1rem', transition: 'transform 0.2s',
            boxShadow: 'var(--shadow-md)'
          }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Explore More <ArrowRight size={18} />
          </a>
          <a href="/resume.pdf" download style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-main)', 
            padding: '1rem 1.75rem', borderRadius: '30px', fontWeight: 500, fontSize: '1rem', transition: 'background 0.2s'
          }} onMouseOver={e=>e.currentTarget.style.background='var(--pill-hover)'} onMouseOut={e=>e.currentTarget.style.background='var(--card-bg)'}>
            Download Resume <Download size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
