import { projectGroupLabels } from './content.js'

const ORDER = ['live', 'dev', 'offline']

// Situação de um projeto: fora do ar vale mais que "em desenvolvimento".
const groupOf = (project) => {
  if (project.offline) return 'offline'
  if (project.status) return 'dev'
  return 'live'
}

/**
 * Separa os projetos em "No ar", "Em desenvolvimento" e "fora do ar",
 * nessa ordem, mantendo a ordem original dentro de cada grupo.
 * Grupos sem projetos não são devolvidos.
 */
export function groupProjects(list) {
  return ORDER.map((id) => ({
    id,
    label: projectGroupLabels[id],
    items: list.filter((p) => groupOf(p) === id),
  })).filter((group) => group.items.length > 0)
}
