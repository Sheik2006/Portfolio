
import { motion } from 'framer-motion'
import { GraduationCap, Code2, Trophy, BriefcaseBusiness } from 'lucide-react'
import './About.css'

const highlights = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'B.Tech Information Technology',
    detail: 'Francis Xavier Engineering College',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Internship',
    description: 'Front-End Web Development',
    detail: 'Infosmite',
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Full Stack Web Development',
    detail: 'React, Node.js, MongoDB',
  },
  {
    icon: Trophy,
    title: 'Achievement',
    description: '1st Prize – Excentra ’24',
    detail: 'Tech Fest',
  },
]

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>A little introduction about my journey and passion.</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>Turning ideas into digital experiences.</h3>

            <p>
              I'm Sheik Abdul Khadar, an Information Technology student
              passionate about building modern, responsive and user-friendly
              web applications.
            </p>

            <p>
              I enjoy working across frontend and backend technologies,
              creating intuitive interfaces and developing practical
              solutions through code. I'm continuously learning and
              improving my development skills.
            </p>

            <div className="about-details">
              <div>
                <span>Degree</span>
                <strong>B.Tech – Information Technology</strong>
              </div>
              <div>
                <span>College</span>
                <strong>Francis Xavier Engineering College</strong>
              </div>
              <div>
                <span>CGPA</span>
                <strong>8.920 / 10</strong>
              </div>
              <div>
                <span>Graduation</span>
                <strong>2027</strong>
              </div>
            </div>
          </motion.div>

          <div className="about-cards">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  className="about-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  whileHover={{ y: -7 }}
                >
                  <div className="about-card-icon">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    <span>{item.detail}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
