import { projects } from './projects'

export type InlineLink = {
  href: string
  label: string
}

export type InlineSegment = InlineLink | string

function projectLink(id: string): InlineLink {
  const project = projects.find((item) => item.id === id)

  if (!project) {
    throw new Error(`Unknown project id: ${id}`)
  }

  return { href: project.url, label: project.title }
}

export const intro: InlineSegment[][] = [
  [ 'I’m a frontend engineer specializing in Vue, Nuxt and TypeScript. I build type-safe interfaces, reusable component systems and the libraries behind them. I care about APIs that are hard to misuse and interfaces that stay out of the way.' ],
  [
    'I created and maintain ',
    projectLink('notform'),
    ', a headless form library for Vue and Nuxt that works with Zod, Valibot, ArkType and any Standard Schema validator.',
  ],
]
