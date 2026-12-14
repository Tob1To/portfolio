// Architecture diagrams drawn from the documented components of each project.
// Keyed by the `diagram` field in content/projects/*.md.

type Box = { x: number; y: number; w: number; h: number; title: string; sub?: string; strong?: boolean }

function Node({ x, y, w, h, title, sub, strong }: Box) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={3}
        fill={strong ? '#d6e4fb' : '#fffdf3'}
        stroke={strong ? '#245edb' : '#7f9db9'}
        strokeWidth={strong ? 1.6 : 1}
      />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 5)} textAnchor="middle" fill="#0a246a" fontSize="14" fontWeight="700" fontFamily="Tahoma, Verdana, sans-serif">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 15} textAnchor="middle" fill="#444" fontSize="11" fontFamily="Tahoma, Verdana, sans-serif">
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ d, dashed, label, lx, ly }: { d: string; dashed?: boolean; label?: string; lx?: number; ly?: number }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#245edb" strokeWidth={1.6} strokeDasharray={dashed ? '5 5' : undefined} markerEnd="url(#arrow)" />
      {label && (
        <text x={lx} y={ly} textAnchor="middle" fill="#0a246a" fontSize="11" fontFamily="Tahoma, Verdana, sans-serif">
          {label}
        </text>
      )}
    </g>
  )
}

function Frame({ children, label, h = 300 }: { children: React.ReactNode; label: string; h?: number }) {
  return (
    <svg viewBox={`0 0 880 ${h}`} role="img" aria-label={label} className="diagram">
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#245edb" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

function Group({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} fill="none" stroke="#7f9db9" strokeDasharray="4 4" />
      <text x={x + 16} y={y + 22} fill="#4a6a9b" fontSize="11" letterSpacing="1" fontFamily="Tahoma, Verdana, sans-serif">
        {label}
      </text>
    </g>
  )
}

function Helmet() {
  return (
    <Frame label="Smart helmet architecture: pressure sensor and Arduino in the helmet send a helmet-worn signal over HC-05 Bluetooth to the bike unit, whose Arduino drives a servo that opens the ignition shutter.">
      <Group x={10} y={20} w={380} h={260} label="HELMET UNIT" />
      <Group x={490} y={20} w={380} h={260} label="BIKE UNIT" />
      <Node x={30} y={60} w={160} h={64} title="SEN38" sub="pressure sensor" />
      <Node x={210} y={60} w={160} h={64} title="Arduino" sub="threshold + fail-safe" strong />
      <Node x={210} y={190} w={160} h={64} title="HC-05" sub="Bluetooth TX" />
      <Node x={510} y={190} w={160} h={64} title="HC-05" sub="Bluetooth RX" />
      <Node x={690} y={190} w={160} h={64} title="Arduino" sub="access logic" strong />
      <Node x={690} y={60} w={160} h={64} title="Servo motor" sub="actuator" />
      <Node x={510} y={60} w={160} h={64} title="Valve shutter" sub="over ignition slot" />
      <Arrow d="M190 92 H206" />
      <Arrow d="M290 124 V186" label="state" lx={318} ly={160} />
      <Arrow d="M370 222 H506" dashed label="“helmet worn”" lx={438} ly={212} />
      <Arrow d="M670 222 H686" />
      <Arrow d="M770 190 V128" label="PWM" lx={796} ly={162} />
      <Arrow d="M690 92 H674" />
    </Frame>
  )
}

function Weapon() {
  return (
    <Frame h={320} label="Concealed weapon detection: X-ray baggage frames go to YOLOv8n, thermal person frames go to the thermal detector, both feed a fusion engine linked by session token, which drives the alerts dashboard.">
      <Group x={10} y={14} w={560} h={292} label="3 m WALK-THROUGH TUNNEL · ~2.1–2.5 s DECISION (CONCEPT)" />
      <Node x={30} y={60} w={150} h={64} title="X-ray scan" sub="carried baggage" />
      <Node x={30} y={210} w={150} h={64} title="Thermal scan" sub="person" />
      <Node x={210} y={60} w={170} h={64} title="YOLOv8n (ONNX)" sub="STCray · 24 classes" strong />
      <Node x={210} y={210} w={170} h={64} title="Thermal analysis" sub="on-body objects" />
      <Node x={410} y={135} w={140} h={64} title="Session token" sub="person ↔ bag" />
      <Node x={600} y={135} w={130} h={64} title="Fusion engine" sub="one decision" strong />
      <Node x={750} y={135} w={120} h={64} title="Alerts" sub="dashboard" />
      <Arrow d="M180 92 H206" />
      <Arrow d="M180 242 H206" />
      <Arrow d="M380 92 C 470 92, 560 110, 600 150" />
      <Arrow d="M380 242 C 470 242, 560 225, 600 185" />
      <Arrow d="M550 167 H596" dashed />
      <Arrow d="M730 167 H746" />
    </Frame>
  )
}

function Rag() {
  return (
    <Frame h={330} label="Research assistant workflow: upload paper in Streamlit, extract and chunk, index in ChromaDB and TF-IDF, hybrid retrieval, agents read, compare and answer, then a grounded answer with page citations or a refusal.">
      <Node x={10} y={40} w={140} h={64} title="Streamlit" sub="upload paper" />
      <Node x={180} y={40} w={150} h={64} title="Extract + chunk" sub="26 pp → 142 chunks" />
      <Node x={370} y={4} w={160} h={56} title="ChromaDB" sub="vector search" strong />
      <Node x={370} y={84} w={160} h={56} title="TF-IDF" sub="keyword search" strong />
      <Node x={570} y={40} w={150} h={64} title="Hybrid retrieval" sub="merged context" />
      <Group x={180} y={170} w={540} h={146} label="AGENTS" />
      <Node x={200} y={210} w={150} h={64} title="Read" sub="the paper" />
      <Node x={380} y={210} w={150} h={64} title="Compare" sub="related work" />
      <Node x={560} y={210} w={140} h={64} title="Answer" sub="grounded only" />
      <Node x={750} y={160} w={120} h={56} title="Answer" sub="+ page & cite" strong />
      <Node x={750} y={250} w={120} h={56} title="Decline" sub="if unsupported" />
      <Arrow d="M150 72 H176" />
      <Arrow d="M330 64 C 350 50, 352 34, 366 32" />
      <Arrow d="M330 80 C 350 96, 352 110, 366 112" />
      <Arrow d="M530 32 C 550 34, 552 50, 566 62" />
      <Arrow d="M530 112 C 550 110, 552 96, 566 84" />
      <Arrow d="M645 104 V 140 H 275 V 206" />
      <Arrow d="M350 242 H376" />
      <Arrow d="M530 242 H556" />
      <Arrow d="M700 230 C 725 220, 730 195, 746 190" />
      <Arrow d="M700 254 C 725 262, 730 275, 746 278" dashed />
    </Frame>
  )
}

const diagrams: Record<string, { el: () => React.ReactElement; caption: string }> = {
  helmet: {
    el: Helmet,
    caption: 'System architecture: the helmet unit confirms the rider is wearing the helmet; the bike unit only opens the ignition shutter on a valid signal.',
  },
  weapon: {
    el: Weapon,
    caption: 'Screening concept: X-ray (baggage) and thermal (person) run in parallel and are joined by a session token before fusion. The tunnel size and timing are design targets.',
  },
  rag: {
    el: Rag,
    caption: 'Retrieval and response workflow: hybrid retrieval feeds the agents, and answers either cite their page or are declined.',
  },
}

export function ProjectDiagram({ id }: { id?: string }) {
  if (!id || !diagrams[id]) return null
  const D = diagrams[id]
  const El = D.el
  return (
    <figure className="diagram-fig">
      <div className="diagram-scroll">
        <El />
      </div>
      <figcaption>{D.caption}</figcaption>
    </figure>
  )
}
