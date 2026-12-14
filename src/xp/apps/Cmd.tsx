import { useEffect, useRef, useState } from 'react'
import { contact, profile } from '@/data/profile'
import { openLink } from '../ui'
import { allFolderPaths, type FsAction, getFolder, norm, parentPath, ROOT } from '../fs'
import { resolveLaunch } from '../launch'
import { useXP } from '../store'
import { useWin } from '../Window'

const BANNER = ["Soham Kamble's Portfolio XP [Version 5.1.2600]", '(C) Copyright 2005-2026 Soham Kamble.', '']

export function CmdApp() {
  const xp = useXP()
  const win = useWin()
  const [cwd, setCwd] = useState(ROOT)
  const [lines, setLines] = useState<string[]>(BANNER)
  const [input, setInput] = useState('')
  const hist = useRef<string[]>([])
  const hi = useRef(0)
  const box = useRef<HTMLDivElement>(null)
  const inp = useRef<HTMLInputElement>(null)

  const prompt = (p: string) => (p === ROOT ? 'C:\\>' : `${p.replace(/^My Computer\\/, '')}>`)

  useEffect(() => {
    box.current?.scrollTo(0, box.current.scrollHeight)
  }, [lines])

  const out = (...l: string[]) => l

  const run = (raw: string): string[] => {
    const [cmdRaw, ...rest] = raw.trim().split(/\s+/)
    const cmd = (cmdRaw ?? '').toLowerCase()
    const arg = rest.join(' ')
    const folder = getFolder(cwd, { binEmpty: xp.state.binEmpty })
    switch (cmd) {
      case '':
        return []
      case 'help':
        return out(
          'Supported commands:',
          '  DIR            lists the current folder',
          '  CD <folder>    changes folder (CD .. goes up)',
          '  TYPE <file>    opens a note in Notepad',
          '  START <thing>  opens a program, folder or page (try START resume)',
          '  WHOAMI  VER  DATE  TIME  HOSTNAME  SYSTEMINFO  IPCONFIG  PING  ECHO  CLS  EXIT',
          '',
        )
      case 'dir': {
        if (!folder) return ['File not found.']
        const l = [` Directory of ${cwd === ROOT ? 'C:\\' : cwd}`, '']
        if (!folder.items.length) l.push('File Not Found')
        for (const it of folder.items) l.push(`${it.action.t === 'folder' ? '<DIR>      ' : '           '} ${it.name}`)
        l.push('', `     ${folder.items.length} item(s)`)
        return l
      }
      case 'cd':
      case 'chdir': {
        if (!arg) return [cwd === ROOT ? 'C:\\' : cwd]
        if (arg === '..') {
          setCwd(parentPath(cwd) ?? ROOT)
          return []
        }
        if (arg === '\\' || arg === '/') {
          setCwd(ROOT)
          return []
        }
        const cand = [norm(arg), norm(`${cwd}\\${arg}`)]
        const hit = cand.find((c) => getFolder(c, { binEmpty: xp.state.binEmpty })) ?? allFolderPaths().find((p) => p.toLowerCase().endsWith(`\\${arg.toLowerCase()}`))
        if (hit) {
          setCwd(hit)
          return []
        }
        return ['The system cannot find the path specified.']
      }
      case 'type': {
        if (!arg) return ['The syntax of the command is incorrect.']
        const it = folder?.items.find((i) => i.name.toLowerCase() === arg.toLowerCase())
        if (!it) return ['The system cannot find the file specified.']
        runAction(it.action)
        return [`Opening ${it.name}...`]
      }
      case 'start': {
        if (!arg) return ['Usage: START <program, folder or page>']
        const l = resolveLaunch(arg)
        if (l) {
          l.open(xp)
          return [`Starting ${l.label}...`]
        }
        const it = folder?.items.find((i) => i.name.toLowerCase() === arg.toLowerCase())
        if (it) {
          runAction(it.action)
          return [`Starting ${it.name}...`]
        }
        return [`Windows cannot find '${arg}'.`]
      }
      case 'cls':
        setLines([])
        return []
      case 'echo':
        return [arg || 'ECHO is on.']
      case 'ver':
        return ['', 'Microsoft Windows XP [Version 5.1.2600]', "(this is a portfolio, not Windows. Soham's Portfolio XP.)", '']
      case 'whoami':
        return ['soham-pc\\soham']
      case 'hostname':
        return ['SOHAM-PC']
      case 'date':
        return [`The current date is: ${new Date().toLocaleDateString('en-US', { weekday: 'short', month: '2-digit', day: '2-digit', year: 'numeric' })}`]
      case 'time':
        return [`The current time is: ${new Date().toLocaleTimeString('en-US')}`]
      case 'systeminfo':
        return ['Host Name:           SOHAM-PC', `OS Name:             Soham Kamble's Portfolio XP`, 'System Type:         Engineer + Researcher + Product Thinker + Storyteller', `Location:            ${profile.location}`, `Contact:             ${contact.email}`, 'Network Card(s):     1 NIC(s) Installed (curiosity)', '']
      case 'ipconfig':
        return ['', 'Windows IP Configuration', '', 'Ethernet adapter Local Area Connection:', '', '   IP Address. . . . . . . . . . . . : 192.168.0.5', '   Subnet Mask . . . . . . . . . . . : 255.255.255.0', '']
      case 'ping':
        return [`Pinging ${arg || 'localhost'} with 32 bytes of data:`, 'Reply: bytes=32 time<1ms TTL=128', 'Reply: bytes=32 time<1ms TTL=128', '', '(simulated; no packets left this tab)']
      case 'exit':
        window.setTimeout(() => xp.close(win.id), 50)
        return []
      case 'bsod':
        window.setTimeout(() => xp.setPhase('bsod'), 200)
        return ['Please do not panic.']
      case 'sudo':
        return ["'sudo' is not recognized as an internal or external command, operable program or batch file.", 'This is Windows. We use Run as administrator.']
      case 'format':
        return ["Nice try. Insert new disk for drive C: and press ENTER... (no.)"]
      case 'rm':
      case 'del':
      case 'rmdir':
        return ['Access is denied. The portfolio is read-only. (Probably for the best.)']
      case 'ls':
        return ["'ls' is not recognized. Did you mean DIR?"]
      default:
        return [`'${cmdRaw}' is not recognized as an internal or external command, operable program or batch file.`]
    }
  }

  const runAction = (a: FsAction) => {
    if (a.t === 'folder') xp.openApp('explorer', { path: a.path }, { key: `explorer:${a.path}` })
    else if (a.t === 'app') xp.openApp(a.app, a.props ?? {}, { key: a.key })
    else if (a.t === 'link') openLink(a.href, a.download)
    else a.run(xp)
  }

  const submit = () => {
    const raw = input
    const res = run(raw)
    hist.current.push(raw)
    hi.current = hist.current.length
    setLines((l) => [...l, `${prompt(cwd)}${raw}`, ...res, ...(res.length ? [''] : [])])
    setInput('')
  }

  return (
    <div className="cmd" onMouseDown={() => window.setTimeout(() => inp.current?.focus(), 0)} ref={box} role="log" aria-label="Command Prompt">
      {lines.map((l, i) => (
        <div key={i}>{l || '\u00a0'}</div>
      ))}
      <div className="cmd-line">
        <span>{prompt(cwd)}</span>
        <input
          ref={inp}
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-label="Command"
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit()
            else if (e.key === 'ArrowUp') {
              e.preventDefault()
              hi.current = Math.max(0, hi.current - 1)
              setInput(hist.current[hi.current] ?? '')
            } else if (e.key === 'ArrowDown') {
              e.preventDefault()
              hi.current = Math.min(hist.current.length, hi.current + 1)
              setInput(hist.current[hi.current] ?? '')
            } else if (e.key === 'Escape') setInput('')
          }}
        />
      </div>
    </div>
  )
}
