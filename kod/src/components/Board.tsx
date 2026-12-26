import type { Square } from 'chess.js'
import { useState, type CSSProperties } from 'react'
import { Chessboard } from 'react-chessboard'
import type { Side } from '../data/types'
import type { Step } from '../lib/line'
import { BoardOverlay, type MarkId } from './BoardOverlay'
import { DARK, LIGHT, pieces } from './theme'

interface Props {
  step: Step
  side: Side
  flipped: boolean
  active?: MarkId | null
  showMarks?: boolean
  /** Podane = można grać. Zwraca, czy ruch przyjęto. */
  onMove?: (from: Square, to: Square) => boolean
}

const square = { fontSize: '10px', fontWeight: 700 } satisfies CSSProperties

export function Board({ step, side, flipped, active = null, showMarks = true, onMove }: Props) {
  const [picked, setPicked] = useState<{ square: Square; fen: string } | null>(null)
  const selected = picked?.fen === step.fen ? picked.square : null

  const styles: Record<string, CSSProperties> = {}
  if (step.last) for (const s of [step.last.from, step.last.to]) styles[s] = { boxShadow: 'inset 0 0 0 100px rgba(241,171,34,.2)' }
  if (selected) styles[selected] = { boxShadow: 'inset 0 0 0 3px #f1ab22' }

  return (
    <div className="board" data-fen={step.fen}>
      <Chessboard
        options={{
          id: 'plansza',
          position: step.fen,
          boardOrientation: flipped ? 'black' : 'white',
          pieces,
          lightSquareStyle: { backgroundColor: LIGHT },
          darkSquareStyle: { backgroundColor: DARK },
          lightSquareNotationStyle: { color: '#8f8a86' },
          darkSquareNotationStyle: { color: '#c4c0bd' },
          alphaNotationStyle: { ...square, position: 'absolute', bottom: 1, right: 3 },
          numericNotationStyle: { ...square, position: 'absolute', top: 1, left: 3 },
          squareStyles: styles,
          animationDurationInMs: 180,
          allowDrawingArrows: false,
          allowDragging: !!onMove,
          allowDragOffBoard: false,
          canDragPiece: ({ piece }) => piece.pieceType[0] === side,
          onPieceDrop: ({ sourceSquare, targetSquare }) => {
            setPicked(null)
            return !!targetSquare && !!onMove?.(sourceSquare as Square, targetSquare as Square)
          },
          onSquareClick: ({ piece, square: s }) => {
            if (!onMove) return
            if (piece?.pieceType[0] === side) setPicked({ square: s as Square, fen: step.fen })
            else if (selected) {
              onMove(selected, s as Square)
              setPicked(null)
            }
          },
        }}
      />
      {showMarks && <BoardOverlay step={step} side={side} flipped={flipped} active={active} />}
    </div>
  )
}
