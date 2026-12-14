import { allCaseStudies, allPosts, allProjects } from 'content-collections'
import { marked } from 'marked'

// Image helper. Hosting is Vercel, which serves the original files from /public as-is.
// Kept as a function so every image goes through one place if an image CDN is added later.
export function cdn(src: string, _width?: number) {
  return src
}

export function slideSrc(dir: string, index: number) {
  return `${dir}/${String(index + 1).padStart(2, '0')}.png`
}

// Content is authored in this repo, so raw HTML (callouts) is allowed.
export function renderMarkdown(md: string) {
  return marked.parse(md, { async: false }) as string
}

export function headings(md: string) {
  return [...md.matchAll(/^## (.+)$/gm)].map((m) => {
    const text = m[1].replace(/[*_`]/g, '').trim()
    return { text, id: slugify(text) }
  })
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Adds ids to <h2> tags so the table of contents can link to them.
export function withHeadingIds(html: string) {
  return html.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
    return `<h2 id="${slugify(inner.replace(/&[a-z#0-9]+;/g, ''))}">${inner}</h2>`
  })
}

// Projects keep their explicit `order` — the first three are fixed by design.
export const projects = [...allProjects].sort((a, b) => a.order - b.order)
export const caseStudies = [...allCaseStudies].sort((a, b) => a.order - b.order)
export const posts = [...allPosts]
  .filter((p) => !p.draft)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

export const postCategories = [
  'Fun Facts About Me',
  'Side Quests',
  'Currently Obsessed With',
  'Random Thoughts',
  'Behind the Camera',
  'Life Lately',
  'Little Things I Like',
  "Things I'm Exploring",
]

export function formatDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export type Project = (typeof allProjects)[number]
export type CaseStudy = (typeof allCaseStudies)[number]
export type Post = (typeof allPosts)[number]
