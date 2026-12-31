
import { motion } from 'framer-motion'
import {
  Code2,
  Globe,
  Database,
  Wrench,
  Braces,
  Monitor,
} from 'lucide-react'
import './Skills.css'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['C', 'Java', 'Python'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MERN Stack'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['GitHub', 'Linux', 'Figma'],
  },
]

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY EXPERTISE</span>
          <h2>Technical <span>Skills.</span></h2>
          <p>Technologies and tools I use to bring ideas to life.</p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >
                <div className="skill-card-heading">
                  <div className="skill-icon">
                    <Icon size={23} />
                  </div>
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.1 + skillIndex * 0.06,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="skills-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Braces size={21} />
          <p>
            Always learning, always building — expanding my skills through
            practical projects and continuous exploration.
          </p>
          <Monitor size={21} />
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
