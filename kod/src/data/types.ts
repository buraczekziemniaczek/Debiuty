import type { Square } from 'chess.js'

export type Side = 'w' | 'b'
export type Style = 'aggressive' | 'calm'

/** Inny sensowny ruch zamiast tego z linii (tylko dla koloru, którego się uczymy). */
export interface Alternative {
  san: string
  why: string
}

/**
 * Czerwona strzałka.
 * now  – figura już teraz atakuje to pole,
 * plan – atak potencjalny: droga jest jeszcze zasłonięta.
 */
export interface Attack {
  from: Square
  to: Square
  kind: 'now' | 'plan'
  why: string
}

/** Czerwone kółko na figurze lub pionku przeciwnika. */
export interface Weak {
  square: Square
  why: string
}

/**
 * attacks i weak opisują pozycję PO tym ruchu. Gdy ich nie podasz, przechodzą
 * z poprzedniej pozycji, dopóki są nadal prawdziwe. Pusta lista [] je kasuje.
 */
export interface Move {
  san: string
  why: string
  instead?: string
  note?: string
  alternatives?: Alternative[]
  attacks?: Attack[]
  weak?: Weak[]
}

export interface Line {
  id: string
  name: string
  idea: string
  moves: Move[]
}

export interface Opening {
  id: string
  name: string
  side: Side
  styles: Style[]
  intro: string
  approach: string
  focus: string[]
  ownPlan: string
  opponentPlan: string
  mistakes: string[]
  /** Pierwsza linia to wariant główny. */
  lines: Line[]
}
