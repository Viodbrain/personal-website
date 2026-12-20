import { useState } from 'react'
import ProjectCard from './ProjectCard.jsx'
import './Projects.css'

const projects = [
  {
    repo: 'tumbleweed',
    details: 'A caller or texter can share a ZIP code and explain how far they can travel. Tumbleweed lists nearby options with hours, addresses, and phone numbers. It also answers questions about SNAP and WIC in plain language.',
    title: 'Tumbleweed',
    description: 'Find nearby food banks, community meals, and assistance programs by text or phone, even without internet access.',
    tags: ['Python'],
    icon: 'M21 11a9 9 0 0 1-13 8l-5 2 1.5-5A9 9 0 1 1 21 11ZM8 10h8M8 14h5',
  },
  {
    repo: 'tumbleweed-submissions',
    details: 'Community members can submit a location or event through a public form. Staff sign in to a separate dashboard to check pending entries, correct information, and decide which resources to publish. MongoDB stores the resource records.',
    title: 'Tumbleweed Submissions',
    description: 'A review dashboard where staff can edit, approve, or reject community resources before they appear in Tumbleweed.',
    tags: ['Python', 'MongoDB'],
    icon: 'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
  },
  {
    repo: 'personal-website',
    details: 'Each project lives in a JavaScript object. React builds the filter buttons from the technology tags and renders a card for each match. Opening a native dialog keeps the filtered list in place, so visitors can pick up where they left off.',
    title: 'Personal Website',
    description: 'My portfolio and a place to learn React by building reusable components, responsive layouts, and project filters.',
    tags: ['React', 'JavaScript'],
    icon: 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
  },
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
