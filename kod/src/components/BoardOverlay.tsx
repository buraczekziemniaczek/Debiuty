import type { Square } from 'chess.js'
import type { Side } from '../data/types'
import type { Step } from '../lib/line'

type Point = [number, number]
type Kind = 'next' | 'alt' | 'attack'

const CELL = 10

const center = (s: Square, flipped: boolean): Point => {
  const x = s.charCodeAt(0) - 97
  const y = 8 - Number(s[1])
  return [((flipped ? 7 - x : x) + 0.5) * CELL, ((flipped ? 7 - y : y) + 0.5) * CELL]
}

const towards = ([ax, ay]: Point, [bx, by]: Point, d: number): Point => {
  const len = Math.hypot(bx - ax, by - ay)
  return [ax + ((bx - ax) / len) * d, ay + ((by - ay) / len) * d]
}

const SIZE: Record<Kind, { width: number; head: number }> = {
  next: { width: 1.7, head: 4.2 },
  alt: { width: 1.7, head: 4.2 },
  attack: { width: 1, head: 3 },
}

interface ArrowProps {
  id: string
  from: Square
  to: Square
  kind: Kind
  knight: boolean
  flipped: boolean
  shift?: number
  className: string
}

function Arrow({ id, from, to, kind, knight, flipped, shift = 0, className }: ArrowProps) {
  let a = center(from, flipped)
  let b = center(to, flipped)
  if (shift) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const off: Point = [(-(b[1] - a[1]) / len) * shift, ((b[0] - a[0]) / len) * shift]
    a = [a[0] + off[0], a[1] + off[1]]
    b = [b[0] + off[0], b[1] + off[1]]
  }
  // Skoczek: najpierw dwa pola, potem jedno w bok, czyli litera L.
  const corner: Point | null = !knight ? null : Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [b[0], a[1]] : [a[0], b[1]]
  const { width, head } = SIZE[kind]
  const before = corner ?? a
  const start = towards(a, corner ?? b, 2.6)
  const tip = towards(b, before, kind === 'attack' ? 3.6 : 0.8)
  const neck = towards(tip, before, head)
  const [ux, uy] = [(tip[0] - neck[0]) / head, (tip[1] - neck[1]) / head]
  const h = head * 0.55
  const shaft = `M${start}${corner ? `L${corner}` : ''}L${neck}`
  const tipPath = `M${tip}L${neck[0] - uy * h},${neck[1] + ux * h}L${neck[0] + uy * h},${neck[1] - ux * h}Z`
  return (
    <g className={className} data-arrow={id} data-shape={knight ? 'L' : 'line'} strokeLinejoin="round">
      {kind === 'next' && (
        <g className="halo">
          <path d={shaft} fill="none" strokeWidth={width + 0.9} />
          <path d={tipPath} strokeWidth={0.9} />
        </g>
      )}
      <path d={shaft} fill="none" strokeWidth={width} />
      <path d={tipPath} stroke="none" />
    </g>
  )
}

/** Klucz oznaczenia wspólny dla szachownicy i opisu (dotknięcie opisu wyróżnia strzałkę). */
export type MarkId = string

export function BoardOverlay({ step, side, flipped, active }: { step: Step; side: Side; flipped: boolean; active: MarkId | null }) {
  const cls = (kind: string, id: MarkId) => `mark ${kind}${active && active !== id ? ' dim' : ''}`
  const next = step.turn === side ? step.next : undefined
  const taken = new Set([next, ...step.alternatives].filter(Boolean).map((m) => m!.from + m!.to))

  return (
    <svg className="overlay" viewBox="0 0 80 80" aria-hidden="true">
      {step.alternatives.map((a, i) => (
        <Arrow key={`alt${i}`} id={`alt${i}`} {...a} kind="alt" knight={a.piece === 'n'} flipped={flipped} className={cls('alt', `alt${i}`)} />
      ))}
      {step.weak.map((w, i) => {
        const [cx, cy] = center(w.square, flipped)
        return <circle key={`weak${i}`} data-circle={w.square} className={cls('weak', `weak${i}`)} cx={cx} cy={cy} r={4.45} />
      })}
      {step.attacks.map((a, i) => (
        <Arrow
          key={`attack${i}`}
          id={`attack${i}`}
          from={a.from}
          to={a.to}
          kind="attack"
          knight={isKnightJump(a.from, a.to)}
          flipped={flipped}
          shift={taken.has(a.from + a.to) ? 2.2 : 0}
          className={cls(a.kind === 'plan' ? 'attack plan' : 'attack', `attack${i}`)}
        />
      ))}
      {next && <Arrow id="next" {...next} kind="next" knight={next.piece === 'n'} flipped={flipped} className={cls('next', 'next')} />}
    </svg>
  )
}

const isKnightJump = (a: Square, b: Square) =>
  Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) * Math.abs(Number(a[1]) - Number(b[1])) === 2
