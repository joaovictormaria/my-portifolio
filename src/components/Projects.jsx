import ImageSlot from './ImageSlot'
import { projects } from '../data/content'
import { groupProjects } from '../data/projectGroups'

const pad = (n) => String(n).padStart(2, '0')

function ProjectCard({ project: p }) {
  // Site fora do ar não entra aqui; sem URL (ex.: em desenvolvimento), o card não é link.
  const isLink = Boolean(p.url)

  const body = (
    <>
      <div className="project__thumb">
        {p.video ? (
          <video className="project__video" src={p.video} autoPlay muted loop playsInline />
        ) : (
          <ImageSlot src={p.image} alt={p.title} placeholder={p.title} />
        )}
      </div>
      <div className="project__body">
        <span className="project__tag">{p.tag}</span>
        <div className="project__title-row">
          <h4 className="project__title">{p.title}</h4>
          {isLink && (
            <span className="project__arrow" aria-hidden="true">
              ↗
            </span>
          )}
        </div>
        <p className="project__desc">{p.desc}</p>
      </div>
    </>
  )

  return isLink ? (
    <a className="project project--link" href={p.url} target="_blank" rel="noreferrer">
      {body}
    </a>
  ) : (
    <article className="project">{body}</article>
  )
}

function OfflineChip({ project: p }) {
  return (
    <li className="project-chip">
      {p.image && (
        <img
          className="project-chip__img"
          src={p.image}
          alt=""
          loading="lazy"
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      )}
      <span className="project-chip__name">{p.title}</span>
    </li>
  )
}

export default function Projects() {
  if (!projects.length) return null

  const groups = groupProjects(projects)

  return (
    <section id="projetos" className="projects band reveal">
      <div className="container">
        <header className="projects__head">
          <h2 className="projects__title">Projetos</h2>
          <p className="projects__lead">
            Produtos e sites que desenvolvi, do frontend à API.
          </p>
          <span className="projects__count">{pad(projects.length)}</span>
        </header>

        {groups.map((group) => (
          <div className="projects__group" data-group={group.id} key={group.id}>
            <h3 className="projects__group-head">
              <span className="projects__group-label">{group.label}</span>{' '}
              <span className="projects__group-count">{pad(group.items.length)}</span>
            </h3>

            {group.id === 'offline' ? (
              <ul className="projects__offline">
                {group.items.map((p) => (
                  <OfflineChip project={p} key={p.title} />
                ))}
              </ul>
            ) : (
              <div className="projects__grid">
                {group.items.map((p) => (
                  <ProjectCard project={p} key={p.title} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
