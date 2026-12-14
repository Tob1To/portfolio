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
