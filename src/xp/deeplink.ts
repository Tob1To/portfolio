// URL <-> window mapping, so every project, case study and note keeps a shareable link.
import { caseStudies, posts, projects } from '@/lib/content'
import type { Win, XPApi } from './store'

export function pathForWin(w: Win | undefined): string {
  if (!w) return '/'
  const p = w.props as Record<string, string>
  switch (w.app) {
    case 'about':
      return '/about'
    case 'resume':
      return '/resume'
    case 'contact':
      return '/contact'
    case 'viewer':
      return p.kind === 'case' ? `/case-studies/${p.slug}` : `/projects/${p.slug}`
    case 'notepad':
      return p.kind === 'post' ? `/fun-corner/${p.slug}` : '/'
    case 'photos':
      return '/fun-corner'
    case 'explorer': {
      const path = (p.path ?? '').toLowerCase()
      if (path.startsWith('c:\\projects')) return '/projects'
      if (path.startsWith('c:\\case studies')) return '/case-studies'
      if (path.startsWith('c:\\fun corner')) return '/fun-corner'
      return '/'
    }
    default:
      return '/'
  }
}

/** Opens whatever the URL points at. Returns false when the path is unknown. */
export function openFromPath(path: string, xp: XPApi, mobile: boolean): boolean {
  const clean = path.replace(/\/+$/, '') || '/'
  const seg = clean.split('/').filter(Boolean)
  const ex = (p: string) => xp.openApp('explorer', { path: p }, { key: `explorer:${p}` })

  if (clean === '/') {
    if (!mobile) xp.openApp('about', {}, { key: 'about' })
    return true
  }
  if (clean === '/about') {
    xp.openApp('about', {}, { key: 'about' })
    return true
  }
  if (clean === '/resume') {
    xp.openApp('resume', {}, { key: 'resume' })
    return true
  }
  if (clean === '/contact') {
    xp.openApp('contact', {}, { key: 'contact' })
    return true
  }
  if (seg[0] === 'projects') {
    ex('C:\\Projects')
    if (seg[1]) {
      if (!projects.some((p) => p.slug === seg[1])) return false
      xp.openApp('viewer', { kind: 'project', slug: seg[1] }, { key: `viewer:project:${seg[1]}` })
    }
    return seg.length <= 2
  }
  if (seg[0] === 'case-studies') {
    ex('C:\\Case Studies')
    if (seg[1]) {
      if (!caseStudies.some((c) => c.slug === seg[1])) return false
      xp.openApp('viewer', { kind: 'case', slug: seg[1] }, { key: `viewer:case:${seg[1]}` })
    }
    return seg.length <= 2
  }
  if (seg[0] === 'fun-corner') {
    if (seg[1]) {
      const post = posts.find((p) => p.slug === seg[1])
      if (!post) return false
      ex(post.placeholder ? 'C:\\Fun Corner\\Notes\\Drafts' : 'C:\\Fun Corner\\Notes')
      xp.openApp('notepad', { kind: 'post', slug: seg[1] }, { key: `notepad:post:${seg[1]}` })
    } else ex('C:\\Fun Corner')
    return seg.length <= 2
  }
  return false
}
