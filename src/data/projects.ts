export type Project = {
  id: string
  title: string
  description: string
  stack: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: 'hackathon-app',
    title: 'Hackathon App',
    description: 'Проект с хакатона, краткое описание.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/username/repo',
  },
]