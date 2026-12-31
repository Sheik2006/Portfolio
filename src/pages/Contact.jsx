import { motion } from 'framer-motion'
import { Mail, Download } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import './Contact.css'

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2>Contact <span>Me.</span></h2>
          <p>Let's build something amazing together.</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Say hello.</h3>
            <p>
              I'm currently available for freelance opportunities and
              full-time roles. If you have a project in mind or just want
              to connect, feel free to reach out.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <Mail size={20} />
                <div>
                  <span>Email</span>
                  <a
                    href="mailto:asheikabdulkhadar@gmail.com"
                    className="contact-link"
                  >
                    asheikabdulkhadar@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-item">
                <Download size={20} />
                <div>
                  <span>Resume</span>
                  <a
                    href="/resume/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Sheik2006"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="http://www.linkedin.com/in/sheik-abdul-khadar/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={20} />
              </a>
              <a
                href="mailto:asheikabdulkhadar@gmail.com"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="form-note">
              <p>
                Prefer to email directly? Use the link above or connect with
                me on LinkedIn or GitHub.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}