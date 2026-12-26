import { useEffect, useMemo, useRef, useState } from 'react'
import { Board } from '../components/Board'
import type { MarkId } from '../components/BoardOverlay'
import { Explanations } from '../components/Explanations'
import { ExportFen } from '../components/ExportFen'
import { Header } from '../components/Header'
import { Icon } from '../components/Icon'
import { LinePicker } from '../components/LinePicker'
import type { Line, Opening } from '../data/types'
import { buildSteps, commonPlies } from '../lib/line'
import { href, replaceRoute } from '../lib/router'

export function Learn({ opening, line }: { opening: Opening; line: Line }) {
  const [ply, setPly] = useState(0)
  const [flipped, setFlipped] = useState(opening.side === 'b')
  const [active, setActive] = useState<MarkId | null>(null)
  const panel = useRef<HTMLElement>(null)
  const steps = useMemo(() => buildSteps(line, opening.side), [line, opening.side])
  const step = steps[ply]

  useEffect(() => { panel.current?.scrollTo(0, 0) }, [step])

  const go = (to: number) => {
    setActive(null)
    setPly(Math.max(0, Math.min(line.moves.length, to)))
  }

  const goRef = useRef(go)
  goRef.current = go
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goRef.current(ply - 1)
      if (e.key === 'ArrowRight') goRef.current(ply + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ply])

  return (
    <div className="play">
      <Header title={opening.name} back={href(opening.id)}>
        <button type="button" className="icon-btn" aria-label="Odwróć szachownicę" onClick={() => setFlipped(!flipped)}>
          <Icon name="flip" />
        </button>
        <ExportFen fen={step.fen} />
      </Header>
      <section className="panel" ref={panel} aria-label="Opis pozycji" aria-live="polite">
        {ply === 0 && <p className="played"><b>{line.name}.</b> {line.idea}</p>}
        <Explanations step={step} ply={ply} side={opening.side} active={active} onActivate={setActive} />
      </section>
      <Board step={step} side={opening.side} flipped={flipped} active={active} />
      <LinePicker
        lines={opening.lines}
        current={line}
        ply={ply}
        onPly={go}
        onLine={(l) => {
          go(Math.min(ply, commonPlies(line, l)))
          replaceRoute(opening.id, 'nauka', l.id)
        }}
      />
      <footer className="bar">
        <button type="button" onClick={() => go(ply - 1)} disabled={ply === 0}>
          <Icon name="prev" />Do tyłu
        </button>
        <button type="button" onClick={() => go(ply + 1)} disabled={ply === line.moves.length}>
          <Icon name="next" />Do przodu
        </button>
      </footer>
    </div>
  )
}
