import { site } from '../site'

export default function Home() {
  return (
    <section
      id="index"
      className="panel panel--dark home"
      aria-label={`${site.name} — portfolio`}
    >
      <h1 className="hero-name">
        <span className="hero-line">
          <span>{site.firstName}</span>
        </span>
        <span className="hero-line hero-line--right">
          <span>{site.lastName}</span>
        </span>
      </h1>
    </section>
  )
}
