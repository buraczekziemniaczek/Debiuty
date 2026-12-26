import { Chess, type Square } from 'chess.js'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Board } from '../components/Board'
import type { MarkId } from '../components/BoardOverlay'
import { Explanations } from '../components/Explanations'
import { ExportFen } from '../components/ExportFen'
import { Header } from '../components/Header'
import { Icon } from '../components/Icon'
import { LinePicker } from '../components/LinePicker'
import type { Line, Opening } from '../data/types'
import { buildSteps } from '../lib/line'
import { toPolish, withNumber } from '../lib/notation'
import { href, replaceRoute } from '../lib/router'

const REPLY_MS = 700

export function Practice({ opening, line }: { opening: Opening; line: Line }) {
  const { side } = opening
  const [ply, setPly] = useState(0)
  const [flipped, setFlipped] = useState(side === 'b')
  const [hint, setHint] = useState(false)
  const [active, setActive] = useState<MarkId | null>(null)
  const [miss, setMiss] = useState<ReactNode>(null)
  const [errors, setErrors] = useState(0)
  const panel = useRef<HTMLElement>(null)
  const steps = useMemo(() => buildSteps(line, side), [line, side])
  const step = steps[ply]
  const myTurn = step.turn === side && !!step.next

  const show = (to: number) => {
    setHint(false)
    setActive(null)
    setMiss(null)
    setPly(to)
  }

  useEffect(() => {
    if (!step.next || step.turn === side) return
    const t = setTimeout(() => show(ply + 1), REPLY_MS)
    return () => clearTimeout(t)
  }, [step, side, ply])

  useEffect(() => { panel.current?.scrollTo(0, 0) }, [step, miss, hint])

  const onMove = (from: Square, to: Square): boolean => {
    if (!myTurn) return false
    let san: string
    try {
      san = new Chess(step.fen).move({ from, to, promotion: 'q' }).san
    } catch {
      return false // ruch nielegalny: figura wraca, to nie jest błąd debiutowy
    }
    if (san === step.next!.san) {
      show(ply + 1)
      return true
    }
    const other = step.alternatives.find((a) => a.san === san)
    setErrors(errors + 1)
    setMiss(
      other ? (
        <><b>{toPolish(san)} to też dobry ruch,</b> ale w tej linii gramy inaczej. {other.why}</>
      ) : (
        <><b>{toPolish(san)} to nie ten ruch.</b> Spróbuj jeszcze raz albo weź podpowiedź.</>
      ),
    )
    return false
  }

  const mine = ply >= 2 && step.turn === side ? steps[ply - 1].last : undefined
  const first = side === 'w' ? 0 : 1

  return (
    <div className="play">
      <Header title={`Trening: ${opening.name}`} back={href(opening.id)}>
        <button type="button" className="icon-btn" aria-label="Odwróć szachownicę" onClick={() => setFlipped(!flipped)}>
          <Icon name="flip" />
        </button>
        <ExportFen fen={step.fen} />
      </Header>
      <section className="panel" ref={panel} aria-label="Opis pozycji" aria-live="polite">
        {miss && <p className="miss">{miss}</p>}
        {hint ? (
          <Explanations step={step} ply={ply} side={side} active={active} onActivate={setActive} />
        ) : (
          <>
            {!step.next && (
              <p className="done"><b>Linia ukończona.</b> {errors ? `Pomyłki: ${errors}.` : 'Bez pomyłek!'}</p>
            )}
            {myTurn && !miss && <p className="your-turn"><b>Twój ruch.</b> Zagraj z pamięci: przeciągnij figurę albo dotknij jej i pola.</p>}
            {mine && <p className="played"><b>{withNumber(mine.san, ply - 2)}</b> {mine.why}</p>}
            {step.last && <p className="played"><b>{withNumber(step.last.san, ply - 1)}</b> {step.last.why}</p>}
          </>
        )}
      </section>
      <Board step={step} side={side} flipped={flipped} active={active} showMarks={hint} onMove={onMove} />
      <LinePicker
        lines={opening.lines}
        current={line}
        ply={ply}
        visible={ply}
        onLine={(l) => replaceRoute(opening.id, 'trening', l.id)}
      />
      <footer className="bar">
        <button type="button" onClick={() => show(Math.max(first, step.turn === side ? ply - 2 : ply - 1))} disabled={ply <= first}>
          <Icon name="prev" />Do tyłu
        </button>
        <button type="button" onClick={() => { setMiss(null); setHint(true) }} disabled={!myTurn || hint}>
          <Icon name="hint" />Podpowiedź
        </button>
        <button type="button" onClick={() => { setErrors(0); show(0) }} disabled={ply === 0}>
          <Icon name="restart" />Od nowa
        </button>
      </footer>
    </div>
  )
}
