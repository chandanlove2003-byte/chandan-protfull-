import { motion } from 'framer-motion'

function About() {
  return (
    <motion.section
      className="section"
      id="about"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2>About Me</h2>
      <p className="section-text">
        I am a passionate full stack developer focused on building modern, premium,
        animated, and user-friendly web applications. I enjoy creating responsive
        interfaces, clean UI, smooth transitions, and backend APIs that solve real problems.
      </p>
    </motion.section>
  )
}

export default About