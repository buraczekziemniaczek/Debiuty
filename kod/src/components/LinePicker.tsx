import { useEffect, useRef } from 'react'
import type { Line } from '../data/types'
import { toPolish } from '../lib/notation'

interface Props {
  lines: Line[]
  current: Line
  ply: number
  /** Ile ruchów pokazać (trening ukrywa przyszłe). */
  visible?: number
  onPly?: (ply: number) => void
  onLine: (line: Line) => void
}

export function LinePicker({ lines, current, ply, visible = current.moves.length, onPly, onLine }: Props) {
  const strip = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = strip.current
    const el = box?.querySelector<HTMLElement>('.current')
    if (!box) return
    box.scrollTo({ left: el ? el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2 : 0, behavior: 'smooth' })
  }, [ply, current, visible])

  return (
    <nav className="lines" aria-label="Linie debiutowe">
      <div className="line-current">
        <span className="line-name">{current.name}</span>
        <div className="strip" ref={strip}>
          {visible === 0 && <span className="muted">Pozycja początkowa</span>}
          {current.moves.slice(0, visible).map((mv, i) => (
            <span key={i} className="move-cell">
              {i % 2 === 0 && <span className="num">{i / 2 + 1}.</span>}
              <button
                type="button"
                className={i === ply - 1 ? 'move current' : 'move'}
                aria-current={i === ply - 1 ? 'step' : undefined}
                disabled={!onPly}
                onClick={() => onPly?.(i + 1)}
              >
                {toPolish(mv.san)}
              </button>
            </span>
          ))}
        </div>
      </div>
      {lines
        .filter((l) => l !== current)
        .map((l) => (
          <button key={l.id} type="button" className="line-other" onClick={() => onLine(l)}>
            {l.name}
          </button>
        ))}
    </nav>
  )
}
