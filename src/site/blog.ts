import { useEffect, useState } from 'react'

// Your blog lives on another site; this file pulls the latest posts from it.
// Set ONE of these in Vercel (Settings > Environment Variables), then redeploy:
//   VITE_DEVTO_USERNAME   your dev.to username        (e.g. sohamkamble)
//   VITE_HASHNODE_HOST    your Hashnode blog address  (e.g. soham.hashnode.dev)
const DEVTO = (import.meta.env.VITE_DEVTO_USERNAME as string | undefined)?.trim()
const HASHNODE = (import.meta.env.VITE_HASHNODE_HOST as string | undefined)?.trim()
const LIMIT = 6

export type BlogPost = { url: string; title: string; excerpt: string; date: string; minutes?: number; cover?: string; tags: string[] }

export const blogSource = DEVTO
  ? { name: 'dev.to', url: `https://dev.to/${DEVTO}` }
  : HASHNODE
    ? { name: 'Hashnode', url: `https://${HASHNODE}` }
    : null

export function formatPostDate(d: string) {
  const t = new Date(d)
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

async function fromDevto(user: string): Promise<BlogPost[]> {
  const r = await fetch(`https://dev.to/api/articles?username=${encodeURIComponent(user)}&per_page=${LIMIT}`)
  if (!r.ok) throw new Error(String(r.status))
  const j = (await r.json()) as Array<Record<string, any>>
  return j.map((a) => ({
    url: a.url,
    title: a.title,
    excerpt: a.description ?? '',
    date: a.published_at ?? a.created_at,
    minutes: a.reading_time_minutes,
    cover: a.cover_image || undefined,
    tags: Array.isArray(a.tag_list) ? a.tag_list : String(a.tag_list ?? '').split(',').map((t: string) => t.trim()).filter(Boolean),
  }))
}

async function fromHashnode(host: string): Promise<BlogPost[]> {
  const query = `query($host:String!,$n:Int!){publication(host:$host){posts(first:$n){edges{node{title brief url publishedAt readTimeInMinutes coverImage{url} tags{name}}}}}}`
  const r = await fetch('https://gql.hashnode.com', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables: { host, n: LIMIT } }),
  })
  if (!r.ok) throw new Error(String(r.status))
  const j = await r.json()
  const edges = j?.data?.publication?.posts?.edges ?? []
  return edges.map(({ node: n }: any) => ({
    url: n.url,
    title: n.title,
    excerpt: n.brief ?? '',
    date: n.publishedAt,
    minutes: n.readTimeInMinutes,
    cover: n.coverImage?.url,
    tags: (n.tags ?? []).map((t: { name: string }) => t.name),
  }))
}

export function useBlogPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [state, setState] = useState<'loading' | 'ok' | 'empty' | 'error'>(blogSource ? 'loading' : 'empty')
  useEffect(() => {
    if (!blogSource) return
    const key = 'dh-blog-cache'
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || 'null')
      if (c && Date.now() - c.t < 10 * 60 * 1000 && Array.isArray(c.posts)) {
        setPosts(c.posts)
        setState(c.posts.length ? 'ok' : 'empty')
        return
      }
    } catch {
      /* ignore */
    }
    let live = true
    ;(DEVTO ? fromDevto(DEVTO) : fromHashnode(HASHNODE!))
      .then((p) => {
        if (!live) return
        setPosts(p)
        setState(p.length ? 'ok' : 'empty')
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), posts: p })) } catch { /* ignore */ }
      })
      .catch(() => live && setState('error'))
    return () => { live = false }
  }, [])
  return { posts, state }
}
