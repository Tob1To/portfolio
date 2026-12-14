// Fun Corner photographs.
// Drop image files into src/assets/fun/ (jpg, png, webp, gif, avif). They appear in
// C:\Fun Corner\Pictures automatically, at their original quality and aspect ratio.
// Optional: add src/assets/fun/captions.json  ->  { "tokyo.jpg": { "title": "…", "caption": "…" } }

const files = import.meta.glob('/src/assets/fun/*.{jpg,jpeg,png,webp,gif,avif,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

const caps = import.meta.glob('/src/assets/fun/captions.json', { eager: true, import: 'default' }) as Record<
  string,
  Record<string, { title?: string; caption?: string }>
>

const captionMap = Object.values(caps)[0] ?? {}

export interface Photo {
  name: string
  src: string
  title: string
  caption?: string
}

export const funPhotos: Photo[] = Object.entries(files)
  .map(([path, src]) => {
    const name = path.split('/').pop() ?? path
    const meta = captionMap[name] ?? {}
    return { name, src, title: meta.title ?? name, caption: meta.caption }
  })
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

// The photo that already lives on the About page.
export const aboutPhoto: Photo = {
  name: 'soham.jpg',
  src: '/img/about/soham.jpg',
  title: 'soham.jpg',
  caption: 'Soham Kamble, smiling at a cafe in round glasses and a striped shirt.',
}

export const allPictures: Photo[] = [aboutPhoto, ...funPhotos]
