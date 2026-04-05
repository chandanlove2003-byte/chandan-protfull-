import { motion } from 'framer-motion'

function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "REST API",
    "Git & GitHub",
    "Responsive Design",
    "Framer Motion",
    "MongoDB",
    "UI/UX Thinking"
  ]

  return (
    <section className="section" id="skills">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills