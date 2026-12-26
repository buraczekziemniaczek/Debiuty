const PL: Record<string, string> = { N: 'S', B: 'G', R: 'W', Q: 'H', K: 'K' }

/** Angielski SAN → polska notacja (S, G, W, H, K). Roszada zostaje bez zmian. */
export function toPolish(san: string): string {
  if (san.startsWith('O')) return san
  return san.replace(/^[NBRQK]/, (c) => PL[c]).replace(/=([NBRQ])/, (_, c: string) => '=' + PL[c])
}

/** Numer przed ruchem: ply liczone od 0. „3.Gb5”, „3...Sf6”. */
export function withNumber(san: string, ply: number): string {
  return `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '...'}${toPolish(san)}`
}
