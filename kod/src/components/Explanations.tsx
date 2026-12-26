import type { ReactNode } from 'react'
import type { Side } from '../data/types'
import type { Step } from '../lib/line'
import { withNumber, toPolish } from '../lib/notation'
import type { MarkId } from './BoardOverlay'

interface Props {
  step: Step
  ply: number
  side: Side
  active: MarkId | null
  onActivate: (id: MarkId | null) => void
}

export function Explanations({ step, ply, side, active, onActivate }: Props) {
  const mine = step.turn === side
  const row = (id: MarkId, kind: string, label: string, body: ReactNode) => (
    <button
      key={id}
      type="button"
      className={`why ${kind}${active === id ? ' active' : ''}`}
      aria-pressed={active === id}
      onClick={() => onActivate(active === id ? null : id)}
    >
      <span className="dot" />
      <span>
        <b>{label}</b> {body}
      </span>
    </button>
  )

  return (
    <>
      {step.last && (
        <p className="played">
          <b>{withNumber(step.last.san, ply - 1)}</b> {step.last.why}
          {!mine && step.last.instead && <> <i>Dlaczego nie inaczej?</i> {step.last.instead}</>}
          {step.last.note && <> <i>Uwaga:</i> {step.last.note}</>}
        </p>
      )}
      {mine && step.next &&
        row('next', 'next', `Teraz ${withNumber(step.next.san, ply)}`, (
          <>
            {step.next.why}
            {step.next.instead && <> <i>Dlaczego nie inaczej?</i> {step.next.instead}</>}
          </>
        ))}
      {step.alternatives.map((a, i) => row(`alt${i}`, 'alt', `Można też ${toPolish(a.san)}:`, a.why))}
      {step.attacks.map((a, i) =>
        row(`attack${i}`, a.kind === 'plan' ? 'attack plan' : 'attack', `${a.kind === 'plan' ? 'Możliwy atak' : 'Atak'} ${a.from}→${a.to}:`, a.why),
      )}
      {step.weak.map((w, i) => row(`weak${i}`, 'weak', `Słaby punkt ${w.square}:`, w.why))}
      {!mine && step.next && (
        <p className="reply">
          <b>Odpowiedź przeciwnika: {withNumber(step.next.san, ply)}</b> {step.next.why}
        </p>
      )}
      {!step.next && <p className="reply"><b>Koniec linii.</b> Wybierz inną linię albo sprawdź się w treningu.</p>}
    </>
  )
}
