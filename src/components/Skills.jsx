import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Table as TableIcon } from 'lucide-react';

const skillsData = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "HTML/CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
    ]
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
      { name: "SQLAlchemy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlalchemy/sqlalchemy-original.svg" }
    ]
  },
  {
    category: "Tools & Databases",
    items: [
      { name: "SQLite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Cursor AI", LucideIcon: Terminal },
      { name: "Excel", LucideIcon: TableIcon }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  return (
    <section id="skills" className="py-32 px-8 max-w-6xl mx-auto relative z-10 w-full">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900 dark:text-gray-100">Technical Skills</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400">Technologies & Tools I work with</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {skillsData.map((skillGroup, i) => (
          <motion.div
            key={i}
            className="flex flex-col bg-white/50 dark:bg-black/20 backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.15, duration: 0.7, ease: "easeOut" }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center justify-center text-center">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
                {skillGroup.category}
              </span>
            </h3>
            
            <motion.div 
              className="grid grid-cols-2 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {skillGroup.items.map((item, j) => (
                <motion.div
                  key={j}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0px 10px 30px -10px rgba(99, 102, 241, 0.4)",
                    backgroundColor: "rgba(255, 255, 255, 0.1)"
                  }}
                  className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-gray-50/50 dark:bg-white/5 border border-gray-100 dark:border-white/10 transition-colors cursor-default"
                >
                  {item.icon ? (
                    <img 
                      src={item.icon} 
                      alt={`${item.name} icon`} 
                      className="w-10 h-10 object-contain drop-shadow-md"
                    />
                  ) : item.LucideIcon ? (
                    <item.LucideIcon size={40} className="text-indigo-500 drop-shadow-md" />
                  ) : null}
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {item.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
