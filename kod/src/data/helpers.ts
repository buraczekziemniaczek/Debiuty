import type { Square } from 'chess.js'
import type { Alternative, Attack, Move, Weak } from './types'

export const m = (san: string, why: string, extra: Omit<Move, 'san' | 'why'> = {}): Move => ({ san, why, ...extra })
export const alt = (san: string, why: string): Alternative => ({ san, why })
export const now = (from: Square, to: Square, why: string): Attack => ({ from, to, kind: 'now', why })
export const plan = (from: Square, to: Square, why: string): Attack => ({ from, to, kind: 'plan', why })
export const weak = (square: Square, why: string): Weak => ({ square, why })
