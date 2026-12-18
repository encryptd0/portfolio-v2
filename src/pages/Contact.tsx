import type { CSSProperties } from 'react'
import Icon from '../components/Icon'
import { site } from '../site'

export default function Contact() {
  return (
    <section
      id="contact"
      className="panel panel--dark contact reveal-panel"
      aria-labelledby="contact-title"
    >
      <h2 className="sr-only" id="contact-title">
        Contact
      </h2>

      <div className="panel-inner contact-inner">
        <a className="contact-email" href={`mailto:${site.email}`}>
          {site.email}
        </a>

        <ul className="social-list" aria-label="Social links">
          {site.socials.map((social, index) => (
            <li
              key={social.label}
              style={
                {
                  '--reveal-delay': `${140 + index * 65}ms`,
                } as CSSProperties
              }
            >
              <a
                className="social-link"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                <Icon name={social.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
