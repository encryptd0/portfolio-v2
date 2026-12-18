import type { CSSProperties } from 'react'
import { site } from '../site'

export default function About() {
  const { about } = site

  return (
    <section
      id="about"
      className="panel panel--light reveal-panel"
      aria-labelledby="about-title"
    >
      <div className="panel-inner">
        <header className="page-head">
          <h2 className="display" id="about-title">
           Who am i. 
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                style={
                  {
                    '--reveal-delay': `${120 + index * 90}ms`,
                  } as CSSProperties
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* <aside className="facts" aria-label="Quick facts">
            {about.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <span className="fact-label">{fact.label}</span>
                <p>{fact.value}</p>
              </div>
            ))}
          </aside> */}
        </div>

        {/* <div className="path">
          {about.timeline.map((item) => (
            <article className="path-item" key={item.index}>
              <span className="path-index">{item.index}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div> */}
      </div>
    </section>
  )
}
