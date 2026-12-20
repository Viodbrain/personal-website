export default function ProjectCard({ project }) {
  const { repo, title, description, tags, icon } = project

  return (
    <article className="project-card">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={icon} />
      </svg>
      <h3>{title}</h3>
      <p>{description}</p>
      <ul aria-label="Technologies">
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      <a href={`https://github.com/Viodbrain/${repo}`} aria-label={`View ${title} on GitHub`}>
        View on GitHub <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}
