import { renderMarkdown, withHeadingIds } from '@/lib/content'

export function Markdown({ source, className = '' }: { source: string; className?: string }) {
  const html = withHeadingIds(renderMarkdown(source))
  return <div className={`prose-sk ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
}
