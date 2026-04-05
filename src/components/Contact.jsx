import { useState } from 'react'
import { motion } from 'framer-motion'
import axios from 'axios'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post('http://localhost:5000/api/contact', form)
      setStatus(res.data.message)
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus('Something went wrong. Please try again.')
    }
  }

  return (
    <motion.section
      className="section"
      id="contact"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h2>Contact Me</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          rows="6"
          placeholder="Write your message..."
          value={form.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="btn primary">Send Message</button>

        {status && <p className="status">{status}</p>}
      </form>
    </motion.section>
  )
}

export default Contact