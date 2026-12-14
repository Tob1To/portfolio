// Music shown in the dock. These are links to the official sources, nothing is hosted here.
export const favourites = [
  { title: 'Toby Fox, all releases', artist: 'Toby Fox', where: 'Spotify', url: 'https://open.spotify.com/artist/57DlMWmbVIf2ssJ8QBpBau' },
  { title: 'UNDERTALE Soundtrack', artist: 'Toby Fox', where: 'Bandcamp', url: 'https://tobyfox.bandcamp.com/album/undertale-soundtrack' },
  { title: 'DELTARUNE Chapters 3+4 OST', artist: 'Toby Fox', where: 'Bandcamp', url: 'https://tobyfox.bandcamp.com' },
  { title: 'In Rainbows', artist: 'Radiohead', where: 'Spotify', url: 'https://open.spotify.com/album/5vkqYmiPBYLaalcmjujWxK' },
]

// Spotify albums that play inside the dock. To add one, open the album on Spotify, choose Share > Copy link,
// and paste the long ID from the link (open.spotify.com/album/THIS_PART) here.
// kind is 'artist' or 'album' (the word after open.spotify.com/ in the link).
export const spotifyEmbeds: { kind: 'artist' | 'album'; id: string; title: string; h: number }[] = [
  { kind: 'artist', id: '57DlMWmbVIf2ssJ8QBpBau', title: 'Toby Fox on Spotify', h: 352 },
  { kind: 'album', id: '5vkqYmiPBYLaalcmjujWxK', title: 'Radiohead, In Rainbows', h: 152 },
]

// Your own audio files. Put them in public/audio/ and add a line here. They play in the dock like the built-in tracks.
// Good free source: HydroGene's "High Quality 16-bit RPG Music" on itch.io (28 tracks, CC0 public domain, no credit needed).
// Download the pack, pick a few .mp3 files, drop them into public/audio/ and list them, for example:
//   { title: 'Battle Theme I', src: '/audio/battle-theme-1.mp3', credit: 'HydroGene · CC0' },
export const fileTracks: { title: string; src: string; credit: string }[] = []

// Free chiptune to find and download yourself. Licences are as shown on each page; check the page before you use a track.
export const freeFinds: { title: string; by: string; license: string; url: string }[] = [
  { title: 'High Quality 16-bit RPG Music (28 tracks)', by: 'HydroGene', license: 'CC0, no credit needed', url: 'https://hydrogene.itch.io/high-quality-16-bit-music' },
  { title: '16-bit, Battle Theme I', by: 'HydroGene', license: 'CC0, no credit needed', url: 'https://opengameart.org/node/178920' },
  { title: 'Bitrate Royalty: Pixel & Chiptune Soundtrack Pack', by: 'aroldv', license: 'CC BY 4.0, credit required', url: 'https://opengameart.org/content/bitrate-royalty-pixel-chiptune-soundtrack-pack' },
]
