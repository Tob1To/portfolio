// Turns the site's Markdown (with a little raw HTML for callouts) into plain text for Notepad and search.

function decode(s: string) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
}

export function mdToText(md: string): string {
  let t = md

  // callouts -> labelled paragraphs
  t = t.replace(/<div class="callout callout-todo">([\s\S]*?)<\/div>/g, (_m, inner: string) => `\n[TODO] ${stripTags(inner)}\n`)
  t = t.replace(/<div class="callout[^"]*">([\s\S]*?)<\/div>/g, (_m, inner: string) => `\n>> ${stripTags(inner)}\n`)
  t = t.replace(/<div class="legend">[\s\S]*?<\/div>/g, '')

  // tables -> "a | b | c" lines
  t = t.replace(/^\|?\s*[-:| ]+\|[-:| ]*$/gm, '')
  t = t.replace(/^\|(.+)\|\s*$/gm, (_m, row: string) =>
    row
      .split('|')
      .map((c) => c.trim())
      .join('  |  '),
  )

  t = t
    .replace(/^#{1,6}\s+(.*)$/gm, (_m, h: string) => `\n${h.toUpperCase()}\n${'-'.repeat(Math.min(h.length, 60))}`)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/__(.+?)__/g, '$1')
    .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,;:!?]|$)/g, '$1$2')
    .replace(/(^|[\s(])_(?!\s)(.+?)_(?=[\s).,;:!?]|$)/g, '$1$2')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '[image: $1]')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, text: string, url: string) => (url.startsWith('/') ? text : `${text} (${url})`))
    .replace(/^\s*[-*]\s+/gm, '  * ')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, '')

  return decode(t).replace(/\n{3,}/g, '\n\n').trim()
}

function stripTags(s: string) {
  return decode(s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())
}

export function plain(md: string): string {
  return mdToText(md).replace(/\s+/g, ' ')
}
