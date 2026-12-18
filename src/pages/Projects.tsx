import type { CSSProperties } from 'react'
import { site } from '../site'

export default function Projects() {
  return (
    <section
      id="projects"
      className="panel panel--light reveal-panel"
      aria-labelledby="projects-title"
    >
      <div className="panel-inner">
        <header className="page-head">
          <div className="page-head-row">
            <h2 className="display display--single" id="projects-title">
              Creations.
            </h2>
          </div>
        </header>

        <ul className="project-list">
          {site.projects.map((project, index) => {
            const content = (
              <>
                <div className="project-head">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-meta">
                    {project.href ? (
                      <span className="project-arrow" aria-hidden="true">
                        ↗
                      </span>
                    ) : null}
                  </span>
                </div>
              </>
            )

            return (
              <li
                className="project"
                key={project.title}
                style={
                  {
                    '--reveal-delay': `${100 + index * 85}ms`,
                  } as CSSProperties
                }
              >
                {project.href ? (
                  <a
                    className="project-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {content}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="project-static">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
