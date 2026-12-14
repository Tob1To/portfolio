import { HeadContent, Scripts, createRootRoute, useRouterState } from '@tanstack/react-router'
import { XPApp } from '@/xp/Shell'
import { caseStudies, projects } from '@/lib/content'
import { contact, profile } from '@/data/profile'

import '../styles.css'

const siteName = 'Soham Kamble · Engineer, researcher, product thinker'
const siteDescription =
  'Portfolio of Soham Kamble, an ECE student at IIIT Naya Raipur. Engineering projects, product and market-research case studies, and a Fun Corner, presented as a Windows XP desktop.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: siteName },
      { name: 'description', content: siteDescription },
      { name: 'theme-color', content: '#245edb' },
      { property: 'og:title', content: siteName },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => null,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <XPApp initialPath={pathname} />
        {/* Readable by crawlers, screen readers and no-JS visitors; the desktop itself is the visual UI. */}
        <div className="sr-only" id="seo-content">
          <h1>{profile.name}</h1>
          <p>{profile.summary}</p>
          <nav aria-label="Portfolio contents">
            <h2>Projects</h2>
            <ul>
              {projects.map((p) => (
                <li key={p.slug}>
                  <a href={`/projects/${p.slug}`}>{p.title}</a>: {p.summary}
                </li>
              ))}
            </ul>
            <h2>Case studies</h2>
            <ul>
              {caseStudies.map((c) => (
                <li key={c.slug}>
                  <a href={`/case-studies/${c.slug}`}>{c.title}</a>: {c.summary}
                </li>
              ))}
            </ul>
            <a href={profile.resumePdf}>Download resume (PDF)</a> · <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </nav>
        </div>
        <noscript>
          <p style={{ padding: 24, font: '14px Tahoma, sans-serif' }}>This portfolio is a Windows XP-style desktop and needs JavaScript. Resume: <a href={profile.resumePdf}>PDF</a>. Email: {contact.email}</p>
        </noscript>
        <div hidden>{children}</div>
        <Scripts />
      </body>
    </html>
  )
}
