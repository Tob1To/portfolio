// Hand-drawn 12x12 pixel sprites (original art). Each string is one row; '.' is transparent.
const PAL: Record<string, string> = {
  k: '#0b1030',
  w: '#f4f7ff',
  c: '#5de0ff',
  b: '#2a6cff',
  y: '#ffd84d',
  r: '#ff4d6d',
  g: '#9aa3c7',
  p: '#ff9ecb',
  o: '#ff9a3d',
  n: '#8a5a2b',
  e: '#4fd18b',
  v: '#7c6cff',
}

export const SPRITES: Record<string, string[]> = {
  key: ['...kkkk.....', '..kyyyyk....', '..ky..yk....', '..kyyyyk....', '...kyyk.....', '...kyyk.....', '...kyykkk...', '...kyyyyk...', '...kyykkk...', '...kyyyyk...', '...kkkkkk...', '............'],
  train: ['..kkkkkkkk..', '.kwwwwwwwwk.', '.kwcwwwwcwk.', '.kwccwwccwk.', '.kwwwwwwwwk.', '.kbbbbbbbbk.', '.kbyyyyyybk.', '.kbbbbbbbbk.', '..kkkkkkkk..', '..y......y..', 'kkkkkkkkkkkk', '............'],
  moon: ['....yyyy....', '..yyyyw.....', '.yyyw.......', '.yyw........', 'yyyw........', 'yyyw........', 'yyyw........', 'yyyw........', '.yyyw.......', '.yyyyw......', '..yyyyyyy...', '....yyyy....'],
  camera: ['............', '....kkkk....', 'kkkkgggkkkkk', 'kggggggggggk', 'kgggkkkkgygk', 'kggkcccckggk', 'kggkcwcckggk', 'kggkcccckggk', 'kgggkkkkgggk', 'kggggggggggk', 'kkkkkkkkkkkk', '............'],
  film: ['kkkkkkkkkkkk', 'kwkwkwkwkwkk', 'kkkkkkkkkkkk', 'kccckbbbkrrk', 'kccckbbbkrrk', 'kccckbbbkrrk', 'kccckbbbkrrk', 'kkkkkkkkkkkk', 'kwkwkwkwkwkk', 'kkkkkkkkkkkk', '............', '............'],
  star: ['.....yy.....', '.....yy.....', '....yyyy....', 'yyyyyyyyyyyy', '.yyyyyyyyyy.', '..yyyyyyyy..', '...yyyyyy...', '...yyyyyy...', '..yyyyyyyy..', '..yyy..yyy..', '.yyy....yyy.', '.yy......yy.'],
  heart: ['............', '.rrr....rrr.', 'rrwrr..rrrrr', 'rwrrrrrrrrrr', 'rrrrrrrrrrrr', 'rrrrrrrrrrrr', '.rrrrrrrrrr.', '..rrrrrrrr..', '...rrrrrr...', '....rrrr....', '.....rr.....', '............'],
  cat: ['g..........g', 'gg........gg', 'ggg......ggg', 'gggggggggggg', 'gggggggggggg', 'ggyyggggyygg', 'ggykggggkygg', 'gggggppggggg', 'gggggggggggg', '.gggwwwwggg.', '.gggwwwwggg.', '..gg....gg..'],
  helmet: ['............', '...kkkkkk...', '..kbbbbbbk..', '.kbbbwwbbbk.', '.kbbwwbbbbbk', '.kbbbbbbbbbk', '.kkkkkkkkkbk', '.kcccccckbbk', '.kccwccckbbk', '.kkkkkkkkkk.', '............', '............'],
  shield: ['.kkkkkkkkkk.', 'kbbbbbbbbbbk', 'kbbbbccbbbbk', 'kbbbbccbbbbk', 'kbbccccccbbk', 'kbbccccccbbk', 'kbbbbccbbbbk', '.kbbbccbbbk.', '.kbbbccbbbk.', '..kbbbbbbk..', '...kbbbbk...', '....kkkk....'],
  chat: ['............', '.kkkkkkkkkk.', 'kwwwwwwwwwwk', 'kwcwwcwwcwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kkkkwwkkkk.', '....kwwk....', '.....kwk....', '......k.....', '............', '............'],
  wave: ['............', '............', '............', '..cc........', '.cbbc..cc...', 'cb..bcbbbc..', 'b....bb..bc.', '............', 'cccc..cccc..', 'bbbbcbbbbbc.', 'bbbbbbbbbbbb', 'bbbbbbbbbbbb'],
  sun: ['.....yy.....', '.y...yy...y.', '..y......y..', '....yyyy....', '...yyyyyy...', 'yy.yyyyyy.yy', 'yy.yyyyyy.yy', '...yyyyyy...', '....yyyy....', '..y......y..', '.y...yy...y.', '.....yy.....'],
  mail: ['............', 'kkkkkkkkkkkk', 'kwwwwwwwwwwk', 'kkwwwwwwwwkk', 'kwkkwwwwkkwk', 'kwwwkkkkwwwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kkkkkkkkkkkk', '............', '............', '............'],
  pad: ['............', '............', '..kkkkkkkk..', '.kvvvvvvvvk.', 'kvvvkvvvyvvk', 'kvvkkkvvyvyk', 'kvvvkvvvvyvk', 'kvvvvvvvvvvk', 'kvvkkvvkkvvk', '.kkk....kkk.', '............', '............'],
  clock: ['...kkkkkk...', '..kwwwwwwk..', '.kwwwkkwwwk.', 'kwwwwkkwwwwk', 'kwwwwkkwwwwk', 'kwwwwkkkkkwk', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', '.kwwwwwwwwk.', '..kwwwwwwk..', '...kkkkkk...', '............'],
  floppy: ['............', 'kkkkkkkkkkkk', 'kbkwwwwwwkbk', 'kbkwwwwkwkbk', 'kbkwwwwwwkbk', 'kbbbbbbbbbbk', 'kbbbbbbbbbbk', 'kbwwwwwwwwbk', 'kbwwwwwwwwbk', 'kbwwwwwwwwbk', 'kkkkkkkkkkkk', '............'],
  pin: ['............', '....kkkk....', '...krrrrk...', '..krrrrrrk..', '..krrwwrrk..', '..krrwwrrk..', '..krrrrrrk..', '...krrrrk...', '...krrrrk...', '....krrk....', '.....kk.....', '............'],
  phone: ['...kkkkkk...', '..kkkkkkkk..', '..kwwwwwwk..', '..kwccccwk..', '..kwccccwk..', '..kwccccwk..', '..kwccccwk..', '..kwwwwwwk..', '..kwwkkwwk..', '..kkkkkkkk..', '............', '............'],
}

export type SpriteName = keyof typeof SPRITES

export function Pixel({ name, size = 48, className = '', title }: { name: string; size?: number; className?: string; title?: string }) {
  const rows = SPRITES[name] ?? SPRITES.star
  const cells: React.ReactNode[] = []
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x]
      if (ch === '.' || !PAL[ch]) continue
      cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={PAL[ch]} />)
    }
  })
  return (
    <svg className={`pixel ${className}`} viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {cells}
    </svg>
  )
}
