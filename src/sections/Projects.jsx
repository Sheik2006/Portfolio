
import { motion } from 'framer-motion'
import { ArrowUpRight, Stethoscope, Scissors, Dumbbell, Layers } from 'lucide-react'
import './Projects.css'

const projects = [
  {
    number: '01',
    title: 'Online Doctor Appointment Booking System',
    category: 'Full Stack Development',
    description:
      'A MERN stack application designed to simplify doctor appointment booking with user authentication and appointment management.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    icon: Stethoscope,
    type: 'featured',
  },
  {
    number: '02',
    title: 'Barber Shop Booking System',
    category: 'Full Stack Development',
    description:
      'A responsive appointment booking application that helps users book barber services through an interactive interface.',
    technologies: ['MongoDB', 'Node.js', 'React', 'JavaScript'],
    icon: Scissors,
    type: 'standard',
  },
  {
    number: '03',
    title: 'Calfit – Fitness App UI/UX Design',
    category: 'UI/UX Design',
    description:
      'A fitness application prototype designed in Figma, featuring user flows, onboarding screens and personalized workout preferences.',
    technologies: ['Figma', 'UI Design', 'Prototyping'],
    icon: Dumbbell,
    type: 'standard',
  },
]

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">WHAT I'VE BUILT</span>
          <h2>Featured <span>Projects.</span></h2>
          <p>A selection of projects that showcase my skills and creativity.</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                className={`project-card ${project.type}`}
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon">
                    <Icon size={27} />
                  </div>
                  <span className="project-category">{project.category}</span>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>

                <div className="project-bottom">
                  <span>Project Overview</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            )
          })}
        </div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Layers size={20} />
          <p>Designed, developed and continuously improved through learning.</p>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

