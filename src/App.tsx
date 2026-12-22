import { lazy, Suspense, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Check, Code2, Copy, Trophy } from 'lucide-react'
import { motion } from 'framer-motion'
import { achievements, contact, projects, skillGroups } from './data/portfolio'
import './App.css'

const HeroScene = lazy(() => import('./canvas/HeroScene'))

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Contact', href: '#contact' },
]

const sectionMotion = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut' as const },
}

function App() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopyStatus('copied')
    } catch (error) {
      console.error('Could not copy the contact email to the clipboard.', error)
      setCopyStatus('error')
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <motion.header
        className="floating-nav"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <a className="wordmark" href="#home" aria-label="Ritvik Vedangi home">
          rv<span>.</span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {navigation.map(({ label, href }) => (
            <a href={href} key={href}>{label}</a>
          ))}
        </nav>
      </motion.header>

      <section className="hero page-gutter" id="home">
        <div className="hero-scene-layer" aria-hidden="true">
          <Suspense fallback={<div className="hero-scene-loading" />}>
            <HeroScene />
          </Suspense>
        </div>
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: 'easeOut' }}
        >
          <p className="eyebrow">AI <span>·</span> DATA SCIENCE <span>·</span> ENGINEERING</p>
          <h1>
            Ritvik
            <br />
            <span>Vedangi</span>
          </h1>
          <p className="hero-role">AI &amp; Data Science Engineer <span>•</span> Builder</p>
          <p className="hero-description">
            Building with Python, ML, and interactive systems.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View Projects <ArrowDownRight size={17} />
            </a>
            <a
              className="button-secondary"
              href={contact.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={17} /> GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>
        <div className="hero-index" aria-hidden="true">
          <span>AI &amp; DATA SCIENCE</span>
          <span>Scroll to explore</span>
        </div>
      </section>

      <motion.section className="content-section page-gutter" id="about" {...sectionMotion}>
        <div className="section-inner about-content">
          <p className="eyebrow">A little about me</p>
          <h2>Curious by nature.<br /><span>Builder by practice.</span></h2>
          <p className="section-description">
            I work across Python, machine learning, and interactive systems—turning ideas into
            thoughtful, useful experiences.
          </p>
        </div>
      </motion.section>

      <motion.section className="work-section page-gutter" id="projects" {...sectionMotion}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Projects</h2>
          </div>
          <a href={contact.githubUrl} className="text-link" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.a
              className="project-card"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} source repository`}
              key={project.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5, rotateX: 1.5, rotateY: index % 2 === 0 ? -1.5 : 1.5 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              style={{ transformPerspective: 900 }}
            >
              <div className="project-card-top">
                <span className="project-index">0{index + 1}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </div>
              <div className="project-card-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-card-bottom">
                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span className="project-tag" key={technology}>{technology}</span>
                  ))}
                </div>
                <span className="repo-link">View repository <ArrowUpRight size={14} /></span>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>

      <motion.section className="content-section page-gutter" id="skills" {...sectionMotion}>
        <div className="section-inner">
          <p className="eyebrow">What I work with</p>
          <h2>Skills</h2>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-card"
                key={group.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, rotateX: 1, rotateY: index % 2 === 0 ? -1 : 1 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                style={{ transformPerspective: 900 }}
              >
                <span className="skill-group-count">0{index + 1}</span>
                <h3>{group.name}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="content-section hackathons-section page-gutter" id="hackathons" {...sectionMotion}>
        <div className="section-inner">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Milestones &amp; builds</p>
              <h2>Achievements &amp; Hackathons</h2>
            </div>
          </div>
          <div className="achievement-grid">
            {achievements.map((achievement, index) => (
              <motion.article
                className="achievement-card"
                key={achievement.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -4, rotateX: 1.2, rotateY: index % 2 === 0 ? -1.2 : 1.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                style={{ transformPerspective: 900 }}
              >
                <div className="achievement-card-top">
                  <Trophy size={18} aria-hidden="true" />
                  <span>{achievement.distinction}</span>
                </div>
                <h3>{achievement.name}</h3>
                <p>{achievement.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.footer className="contact-footer page-gutter" id="contact" {...sectionMotion}>
        <div className="contact-footer-inner">
          <div className="contact-footer-main">
            <div className="contact-footer-heading">
              <p className="eyebrow">Contact</p>
              <span className="contact-email">{contact.email}</span>
            </div>
            <div className="contact-footer-actions">
              <button className="copy-email-button" type="button" onClick={copyEmail}>
                {copyStatus === 'copied' ? <Check size={16} /> : <Copy size={16} />}
                {copyStatus === 'copied' ? 'Email copied' : 'Copy email'}
              </button>
              <a
                className="contact-social-link"
                href={contact.linkedInUrl}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                className="contact-social-link"
                href={contact.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
          <div className="contact-footer-bottom">
            <span>© {new Date().getFullYear()} Ritvik Vedangi</span>
            <span className="copy-status" role="status" aria-live="polite">
              {copyStatus === 'error'
                ? `Copy failed. Select ${contact.email}`
                : copyStatus === 'copied'
                  ? 'Copied to clipboard'
                  : ''}
            </span>
          </div>
        </div>
      </motion.footer>
    </main>
  )
}

export default App
