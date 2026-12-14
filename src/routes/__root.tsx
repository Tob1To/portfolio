import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { Site } from '@/site/Site'
import { contact, profile } from '@/data/profile'

import '@fontsource/pixelify-sans/400.css'
import '@fontsource/pixelify-sans/700.css'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/inter'
import '../styles.css'

const siteName = 'Soham Kamble · Engineer, researcher, product thinker'
const siteDescription =
  'Portfolio of Soham Kamble, an ECE student at IIIT Naya Raipur. Engineering projects, product and market-research case studies, and a blog, with a midnight, film-camera theme.'

const site = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? '').replace(/\/$/, '')

export const Route = createRootRoute({
  head: () => ({
    scripts: [{ children: "try{if(sessionStorage.getItem('dh-intro'))document.documentElement.classList.add('no-intro')}catch(e){}" }],
    links: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }, { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: siteName },
      { name: 'description', content: siteDescription },
      { name: 'theme-color', content: '#172a85' },
      { property: 'og:title', content: siteName },
      { property: 'og:description', content: siteDescription },
      { property: 'og:type', content: 'website' },
      ...(site ? [{ property: 'og:image', content: `${site}/og.png` }, { property: 'og:url', content: site }] : []),
      { name: 'twitter:card', content: site ? 'summary_large_image' : 'summary' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: () => null,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Site />
        <noscript>
          <style>{'.intro{display:none!important}'}</style>
          <p style={{ padding: 24, font: '16px sans-serif', color: '#fff' }}>
            This portfolio uses JavaScript for its scroll effects. Resume: <a href={profile.resumePdf}>PDF</a>. Email: {contact.email}
          </p>
        </noscript>
        <div hidden>{children}</div>
        <Scripts />
      </body>
    </html>
  )
}
