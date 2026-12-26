import { defaultPieces } from 'react-chessboard'

export const LIGHT = '#d7d4d4'
export const DARK = '#807b76'
const FILL = { w: '#f9f9f9', b: '#565656' }

type PieceRenderer = (typeof defaultPieces)[string]

export const pieces: Record<string, PieceRenderer> = Object.fromEntries(
  Object.entries(defaultPieces).map(([key, render]) => [
    key,
    (props) => render({ ...props, fill: FILL[key[0] as 'w' | 'b'] }),
  ]),
)
