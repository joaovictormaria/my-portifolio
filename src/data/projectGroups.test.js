import { test } from 'node:test'
import assert from 'node:assert/strict'
import { groupProjects } from './projectGroups.js'
import { projects } from './content.js'

const titles = (g) => g.items.map((p) => p.title)

test('agrupa os projetos reais nos três grupos, na ordem certa', () => {
  const groups = groupProjects(projects)
  assert.deepEqual(groups.map((g) => g.id), ['live', 'dev', 'offline'])
  assert.deepEqual(groups.map((g) => g.label), ['No ar', 'Em desenvolvimento', 'Site fora do ar, em reparos'])
  assert.deepEqual(titles(groups[0]), ['VELNOX.IA', 'Agenda Barber', 'VideoMaker Mariana', 'Conform.IA', 'Clara Machado Advocacia', 'Biblioteca Mariana'])
  assert.deepEqual(titles(groups[1]), ['VELDOCS', 'Conform.IA API'])
  assert.deepEqual(titles(groups[2]), ['VELNOX App', 'Editor Gabriel', 'VELNOX White Label', 'Conjura'])
})

test('offline vale mais que status', () => {
  const [g] = groupProjects([{ title: 'X', status: 'Em desenvolvimento', offline: true }])
  assert.equal(g.id, 'offline')
})

test('grupos vazios não aparecem', () => {
  assert.deepEqual(groupProjects([{ title: 'A' }, { title: 'B' }]).map((g) => g.id), ['live'])
  assert.deepEqual(groupProjects([]), [])
})

test('mantém a ordem original dentro do grupo', () => {
  const [g] = groupProjects([{ title: 'C' }, { title: 'A' }, { title: 'B' }])
  assert.deepEqual(titles(g), ['C', 'A', 'B'])
})

test('títulos dos projetos não se repetem', () => {
  const all = projects.map((p) => p.title)
  assert.equal(new Set(all).size, all.length)
})
