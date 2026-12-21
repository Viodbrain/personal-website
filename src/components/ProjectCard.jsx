import { useRef } from 'react'

export default function ProjectCard({ project }) {
  const dialog = useRef(null)
  const { repo, title, description, tags, icon, logo, maskLogo, details, links } = project

  const summary = (
    <>
      {logo && maskLogo ? (
        <span aria-hidden="true" className="project-logo project-logo-mask" style={{ maskImage: `url(${logo})` }} />
      ) : logo ? (
        <img className="project-logo" src={logo} alt="" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={icon} />
        </svg>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
      <ul aria-label="Technologies">
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
    </>
  )

  const sourceLink = (
    <a href={`https://github.com/Viodbrain/${repo}`} aria-label={`View ${title} on GitHub`}>
      View on GitHub <span aria-hidden="true">↗</span>
    </a>
  )

  return (
    <article className="project-card">
      {summary}
      <div className="project-actions">
        <button type="button" aria-haspopup="dialog" aria-label={`View details for ${title}`}
          onClick={() => dialog.current.showModal()}>
          View details
        </button>
        {sourceLink}
      </div>

      <dialog ref={dialog} aria-label={title} closedby="any">
        <div className="project-details">
          <button className="project-close" type="button" aria-label="Close details"
            onClick={() => dialog.current.close()}>×</button>
          {summary}
          <h4>How it works</h4>
          <p>{details}</p>
          {links ? (
            <div className="project-links">
              {links.map(({ label, url }) => (
                <a key={url} href={url}>
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : sourceLink}
        </div>
      </dialog>
    </article>
  )
}
