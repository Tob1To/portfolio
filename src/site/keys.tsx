import { createContext, useContext } from 'react'
import { Pixel } from './pixel'

export const KEY_IDS = ['01', '02', '03', '04', '05', '06']
export const KeysCtx = createContext<{ found: string[]; collect: (id: string) => void }>({ found: [], collect: () => {} })

// A small golden key hidden in each section. Click it to collect.
export function KeyPickup({ id }: { id: string }) {
  const { found, collect } = useContext(KeysCtx)
  if (found.includes(id)) return null
  return (
    <button type="button" className={`key-pick k${id}`} onClick={(e) => { e.stopPropagation(); collect(id) }} aria-label="Collect a hidden key" data-nosnap>
      <Pixel name="key" size={34} />
    </button>
  )
}

export function KeyCounter() {
  const { found } = useContext(KeysCtx)
  return (
    <span className={`keys px${found.length === KEY_IDS.length ? ' all' : ''}`} title="Hidden keys found">
      <Pixel name="key" size={16} /> {found.length}/{KEY_IDS.length}
    </span>
  )
}
