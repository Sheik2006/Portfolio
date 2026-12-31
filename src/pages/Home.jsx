import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Download,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'

export default function Home() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <motion.div
          className="availability"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="status-dot" />
          Available for opportunities
        </motion.div>

        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Hello, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Sheik Abdul
          <br />
          <span>Khadar.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Full Stack Developer
        </motion.h2>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          I build responsive web applications and intuitive digital
          experiences by combining clean code with thoughtful design.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <NavLink to="/projects" className="primary-button">
            Explore My Work <ArrowUpRight size={18} />
          </NavLink>

          <a
            href="/resume/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            <Download size={17} /> Download Resume
          </a>
        </motion.div>

        <motion.div
          className="social-links"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <a
            href="https://github.com/Sheik2006"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="http://www.linkedin.com/in/sheik-abdul-khadar/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={19} />
          </a>

          <a
            href="mailto:asheikabdulkhadar@gmail.com"
            aria-label="Email"
          >
            <Mail size={19} />
          </a>
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9, x: 30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
      >
        <div className="photo-glow" />

        <div className="photo-frame">
          <img
            src="/images/profile.png"
            alt="Sheik Abdul Khadar"
            className="profile-photo"
          />
        </div>

        <div className="floating-card">
          <span className="floating-icon">✦</span>
          <div>
            <strong>Creative Mind</strong>
            <p>Building digital experiences</p>
          </div>
        </div>

        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />
      </motion.div>

      <NavLink to="/about" className="scroll-indicator">
        <span>Scroll to explore</span>
        <ArrowDown size={16} />
      </NavLink>
    </section>
  )
}