import { Chess } from 'chess.js'
import { memo } from 'react'
import type { Side } from '../data/types'
import { DARK, LIGHT, pieces } from './theme'

/** Lekka, nieruchoma miniatura pozycji: jeden SVG bez obsługi przeciągania. */
export const MiniBoard = memo(function MiniBoard({ fen, side }: { fen: string; side: Side }) {
  const cells = new Chess(fen).board().flat()
  return (
    <div className="mini" aria-hidden="true">
      {(side === 'w' ? cells : cells.reverse()).map((cell, i) => (
        <div key={i} style={{ background: ((i >> 3) + i) % 2 ? DARK : LIGHT }}>
          {cell && pieces[cell.color + cell.type.toUpperCase()]()}
        </div>
      ))}
    </div>
  )
})
