import { renderToString } from 'react-dom/server'
import { App, getPage } from './App'
import { projects } from './projects'

export const paths = ['/', ...projects.map(project => `/work/${project.id}/`)]
export function render(path: string) {
  const project = getPage(path)
  return {
    html: renderToString(<App path={path}/>),
    title: project ? `${project.title} — Sanchit Pawar` : 'Sanchit Pawar — Creative Frontend Developer',
    description: project?.summary ?? 'Sanchit Pawar is a freelance frontend developer in Thane, India, building React websites, web apps, and interactive Three.js experiences.',
  }
}
