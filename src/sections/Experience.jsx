
import { motion } from 'framer-motion'
import { BriefcaseBusiness, Palette, Code2, ArrowUpRight } from 'lucide-react'
import './Experience.css'

const experiences = [
  {
    number: '01',
    role: 'Front-End Web Development Intern',
    company: 'Infosmite',
    type: 'Internship',
    icon: Code2,
    description:
      'Worked on responsive web application development using HTML, CSS and JavaScript, focusing on reusable UI components and user-friendly interfaces.',
    responsibilities: [
      'Developed responsive web interfaces.',
      'Worked with reusable UI components.',
      'Improved mobile responsiveness and cross-browser compatibility.',
    ],
  },
  {
    number: '02',
    role: 'UI/UX Designing Intern',
    company: 'Infosmite',
    type: 'Internship',
    icon: Palette,
    description:
      'Designed Calfit, a fitness application prototype in Figma, focusing on user flows, onboarding screens and personalized user experiences.',
    responsibilities: [
      'Created UI/UX designs using Figma.',
      'Designed user flows and onboarding screens.',
      'Worked on personalized workout preference interfaces.',
    ],
  },
]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">MY JOURNEY</span>
          <h2>Experience <span>& Learning.</span></h2>
          <p>My professional exposure and practical learning journey.</p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => {
            const Icon = experience.icon

            return (
              <motion.article
                className="experience-card"
                key={experience.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="experience-marker">
                  {experience.number}
                </div>

                <div className="experience-content">
                  <div className="experience-top">
                    <div className="experience-icon">
                      <Icon size={23} />
                    </div>
                    <span className="experience-type">
                      {experience.type}
                    </span>
                  </div>

                  <h3>{experience.role}</h3>

                  <div className="experience-company">
                    <BriefcaseBusiness size={15} />
                    <span>{experience.company}</span>
                  </div>

                  <p className="experience-description">
                    {experience.description}
                  </p>

                  <ul>
                    {experience.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="experience-bottom">
                    <span>Professional Learning</span>
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Experience
