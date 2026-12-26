import { Chess } from 'chess.js'
import { describe, expect, it } from 'vitest'
import { openings } from '../data'
import { attackHolds, buildSteps, commonPlies, weakHolds } from './line'
import { toPolish, withNumber } from './notation'

const filled = (s: string) => expect(s.trim().length).toBeGreaterThan(10)

describe('treść debiutów', () => {
  it('ma unikalne identyfikatory', () => {
    expect(new Set(openings.map((o) => o.id)).size).toBe(openings.length)
  })

  for (const o of openings) {
    describe(o.name, () => {
      it('ma wariant główny i 3 linie', () => {
        expect(o.lines).toHaveLength(4)
        expect(o.lines[0].id).toBe('glowna')
        expect(new Set(o.lines.map((l) => l.id)).size).toBe(4)
      })

      for (const line of o.lines) {
        it(`${line.name}: legalne ruchy, prawdziwe oznaczenia, opisy`, () => {
          const steps = buildSteps(line, o.side) // rzuca wyjątek przy nielegalnym ruchu
          expect(steps).toHaveLength(line.moves.length + 1)
          const chess = new Chess()
          line.moves.forEach((mv, i) => {
            const where = `${line.id} ${withNumber(mv.san, i)}`
            const own = chess.turn() === o.side
            filled(mv.why)
            if (mv.alternatives) expect(own, `${where}: alternatywa przeciwnika`).toBe(true)
            for (const a of mv.alternatives ?? []) {
              filled(a.why)
              expect(a.san, where).not.toBe(mv.san)
            }
            expect(chess.move(mv.san).san, where).toBe(mv.san)
            for (const a of steps[i + 1].attacks) {
              filled(a.why)
              expect(attackHolds(chess, a, o.side), `${where}: atak ${a.from}-${a.to}`).toBe(true)
              if (a.kind === 'plan')
                expect(chess.attackers(a.to, o.side).includes(a.from), `${where}: ${a.from}-${a.to} to już atak`).toBe(false)
            }
            for (const w of steps[i + 1].weak) {
              filled(w.why)
              expect(weakHolds(chess, w, o.side), `${where}: kółko ${w.square}`).toBe(true)
            }
            expect(steps[i + 1].attacks.length, where).toBeLessThanOrEqual(3)
            expect(steps[i + 1].alternatives.length, where).toBeLessThanOrEqual(2)
            expect(steps[i + 1].fen).toBe(chess.fen())
          })
        })
      }
    })
  }
})

describe('linie', () => {
  it('liczy wspólny początek', () => {
    const [main, two] = openings[0].lines
    expect(commonPlies(main, two)).toBe(5)
    expect(commonPlies(main, main)).toBe(main.moves.length)
  })
})

describe('notacja polska', () => {
  it.each([
    ['Nf3', 'Sf3'], ['Bxc6+', 'Gxc6+'], ['Rad1', 'Wad1'], ['Qxd8+', 'Hxd8+'], ['Kxd8', 'Kxd8'],
    ['O-O', 'O-O'], ['O-O-O', 'O-O-O'], ['bxc6', 'bxc6'], ['e8=Q#', 'e8=H#'],
  ])('%s → %s', (en, pl) => expect(toPolish(en)).toBe(pl))
  it('numeruje ruchy', () => {
    expect(withNumber('Nf3', 2)).toBe('2.Sf3')
    expect(withNumber('Nc6', 3)).toBe('2...Sc6')
  })
})
