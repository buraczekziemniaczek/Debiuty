import { Chess, type PieceSymbol, type Square } from 'chess.js'
import type { Alternative, Attack, Line, Move, Side, Weak } from '../data/types'

export interface PlayedMove {
  san: string
  from: Square
  to: Square
  piece: PieceSymbol
}

export interface Step {
  fen: string
  turn: Side
  /** Ruch, który doprowadził do tej pozycji. */
  last?: Move & PlayedMove
  /** Następny ruch linii. */
  next?: Move & PlayedMove
  alternatives: (Alternative & PlayedMove)[]
  attacks: Attack[]
  weak: Weak[]
}

const xy = (s: Square) => [s.charCodeAt(0) - 97, Number(s[1]) - 1] as const

/** Czy figura z pola from sięga pola to, gdyby nic nie stało po drodze. */
export function reaches(chess: Chess, from: Square, to: Square): boolean {
  const piece = chess.get(from)
  if (!piece || from === to) return false
  const [fx, fy] = xy(from)
  const [tx, ty] = xy(to)
  const dx = Math.abs(tx - fx)
  const dy = Math.abs(ty - fy)
  switch (piece.type) {
    case 'n': return dx * dy === 2
    case 'b': return dx === dy
    case 'r': return dx === 0 || dy === 0
    case 'q': return dx === dy || dx === 0 || dy === 0
    case 'k': return Math.max(dx, dy) === 1
    case 'p': return dx === 1 && ty - fy === (piece.color === 'w' ? 1 : -1)
  }
}

export function attackHolds(chess: Chess, a: Attack, side: Side): boolean {
  if (chess.get(a.from)?.color !== side) return false
  const target = chess.get(a.to)
  if (!target || target.color === side) return false
  return a.kind === 'now' ? chess.attackers(a.to, side).includes(a.from) : reaches(chess, a.from, a.to)
}

export function weakHolds(chess: Chess, w: Weak, side: Side): boolean {
  const piece = chess.get(w.square)
  return !!piece && piece.color !== side
}

const preview = (fen: string, san: string): PlayedMove => {
  const { from, to, piece, san: exact } = new Chess(fen).move(san)
  return { san: exact, from, to, piece }
}

/** Wszystkie pozycje linii: indeks = liczba wykonanych ruchów. */
export function buildSteps(line: Line, side: Side): Step[] {
  const chess = new Chess()
  const steps: Step[] = []
  let attacks: Attack[] = []
  let weak: Weak[] = []
  // Pamiętamy figurę, na której stało kółko: inna figura na tym polu to już inna słabość.
  let marked = new Map<Square, string | undefined>()
  let last: Step['last']

  for (let ply = 0; ply <= line.moves.length; ply++) {
    const fen = chess.fen()
    const turn = chess.turn()
    const move = line.moves[ply]
    const next = move && { ...move, ...preview(fen, move.san) }
    steps.push({
      fen,
      turn,
      last,
      next,
      alternatives: turn === side ? (move?.alternatives ?? []).map((a) => ({ ...a, ...preview(fen, a.san) })) : [],
      attacks,
      weak,
    })
    if (!move) break
    chess.move(move.san)
    last = next
    attacks = move.attacks ?? attacks.filter((a) => attackHolds(chess, a, side) && a.from !== next!.to && a.to !== next!.to)
    weak =
      move.weak ??
      weak.filter((w) => weakHolds(chess, w, side) && marked.get(w.square) === chess.get(w.square)?.type)
    marked = new Map(weak.map((w) => [w.square, chess.get(w.square)?.type]))
  }
  return steps
}

/** Ile początkowych ruchów mają wspólnych dwie linie. */
export function commonPlies(a: Line, b: Line): number {
  let i = 0
  while (i < a.moves.length && i < b.moves.length && a.moves[i].san === b.moves[i].san) i++
  return i
}
