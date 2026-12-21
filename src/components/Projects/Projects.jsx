import tumbleweedLogo from '../../assets/images/tumbleweed-logo.png'
import capyHourLogo from '../../assets/images/capy-logo.png'
import { useState } from 'react'
import ProjectCard from './ProjectCard.jsx'
import './Projects.css'

const projects = [
  {
    repo: 'tumbleweed',
    title: 'Tumbleweed',
    description: 'Find nearby food banks and community meals by phone or text, or share a local resource through the website.',
    details: 'Callers and texters can share a ZIP code and travel limits to get addresses, hours, and phone numbers. Community members can submit locations and events online. Staff review each submission before it appears in the directory.',
    tags: ['Python', 'MongoDB'],
    logo: tumbleweedLogo,
    maskLogo: true,
    links: [
      { label: 'Tumbleweed home', url: 'https://tumbleweed.health' },
      { label: 'Resource directory', url: 'https://directory.tumbleweed.health' },
      { label: 'Staff portal', url: 'https://maintain.tumbleweed.health' },
      { label: 'Tumbleweed on GitHub', url: 'https://github.com/Viodbrain/tumbleweed' },
      { label: 'Submissions on GitHub', url: 'https://github.com/Viodbrain/tumbleweed-submissions' },
    ],
  },
  {
    repo: 'personal-website',
    details: 'Each project lives in a JavaScript object. React builds the filter buttons from the technology tags and renders a card for each match. Opening a native dialog keeps the filtered list in place, so visitors can pick up where they left off.',
    title: 'Personal Website',
    description: 'My portfolio and a place to learn React by building reusable components, responsive layouts, and project filters.',
    tags: ['React', 'JavaScript'],
    icon: 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  },
  {
    repo: 'Capy-Hour-Cafe-Style-Guide',
    title: 'Capy Hour Cafe Style Guide',
    description: 'A Style guide made for Capy Hour Cafe, located in Coer d\'Alene, Idaho. This style guide was made to help the Capy Hour Cafe team maintain a consistent brand identity across all platforms.',
    details: 'The Style guide coverns Brading, typography, color palette, and other design elements. It also includes guidelines for creating new materials and maintaining a cohesive visual identity.',
    tags: ['Technical Editing', 'Branding', 'Visual Design'],
    logo: capyHourLogo,
    links: [
      { label: 'Capy Hour Cafe Style Guide', url: 'capyhourstyle.live' },
    ],
  }
]

const filters = ['All', ...new Set(projects.flatMap(project => project.tags))]

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visibleProjects = projects.filter(project =>
    filter === 'All' || project.tags.includes(filter)
  )

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-filters" role="group" aria-label="Filter by technology">
        {filters.map(tag => (
          <button key={tag} type="button" aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}>
            {tag}
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite" aria-atomic="true">
        {visibleProjects.map(project => (
          <ProjectCard key={project.repo} project={project} />
        ))}
      </div>
    </section>
  )
}
