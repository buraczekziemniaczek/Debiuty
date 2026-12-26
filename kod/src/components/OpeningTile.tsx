import type { Opening } from '../data/types'
import { buildSteps } from '../lib/line'
import { href } from '../lib/router'
import { MiniBoard } from './MiniBoard'
import { pieces } from './theme'

const finalFen = new Map<string, string>()
function mainLineEnd(o: Opening): string {
  if (!finalFen.has(o.id)) finalFen.set(o.id, buildSteps(o.lines[0], o.side).at(-1)!.fen)
  return finalFen.get(o.id)!
}

export const OpeningTile = ({ opening }: { opening: Opening }) => (
  <a className="tile" href={href(opening.id)}>
    <span className="tile-title">
      <span className="tile-pawn" role="img" aria-label={opening.side === 'w' ? 'Grasz białymi' : 'Grasz czarnymi'}>
        {pieces[opening.side + 'P']()}
      </span>
      <span>{opening.name}</span>
    </span>
    <MiniBoard fen={mainLineEnd(opening)} side={opening.side} />
  </a>
)
