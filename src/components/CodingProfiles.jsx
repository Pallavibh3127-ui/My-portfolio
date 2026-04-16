import React from 'react';
import { motion } from 'framer-motion';
import { Github, Code2, Terminal } from 'lucide-react';

const profiles = [
  {
    platform: 'LeetCode',
    username: 'Pallavi_BH',
    link: 'https://leetcode.com/u/Pallavi_BH',
    icon: <Code2 size={24} />,
    badge: 'Solved 100+'
  },
  {
    platform: 'GitHub',
    username: 'Pallavibh3127-ui',
    link: 'https://github.com/Pallavibh3127-ui',
    icon: <Github size={24} />,
    badge: 'Top Repos'
  },
  {
    platform: 'HackerRank',
    username: 'pallavibh3127',
    link: 'https://www.hackerrank.com/profile/pallavibh3127',
    icon: <Terminal size={24} />,
    badge: '5 Stars'
  }
];

export default function CodingProfiles() {
  return (
    <section id="profiles" className="section-padding">
      <div className="section-header">
        <h2>Coding Profiles</h2>
        <p>My competitive programming and open-source presence</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {profiles.map((profile, i) => (
          <motion.a
            key={i}
            href={profile.link}
            target="_blank"
            rel="noreferrer"
            className="glass"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover="hover"
            style={{ 
              display: 'block', padding: '2.5rem', borderRadius: '24px', 
              position: 'relative', overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ 
                width: '56px', height: '56px', borderRadius: '16px', background: 'var(--pill-bg)', border: '1px solid var(--border-color)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)'
              }}>
                {profile.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{profile.platform}</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>@{profile.username}</span>
              </div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ 
                fontSize: '0.95rem', fontWeight: 500, color: 'var(--accent-1)', display: 'flex', alignItems: 'center', gap: '0.25rem'
              }}>
                View Profile <span style={{fontSize:'1.2rem'}}>&rarr;</span>
              </span>
            </div>

            <motion.div
              variants={{
                hover: { y: 0, opacity: 1, scale: 1 }
              }}
              initial={{ y: -10, opacity: 0, scale: 0.95 }}
              style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                background: 'var(--accent-gradient)', color: '#fff',
                padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600
              }}
            >
              {profile.badge}
            </motion.div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
