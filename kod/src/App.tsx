import { useEffect } from 'react'
import { openings } from './data'
import { useRoute } from './lib/router'
import { Home } from './screens/Home'
import { Learn } from './screens/Learn'
import { OpeningScreen } from './screens/Opening'
import { Practice } from './screens/Practice'

export function App() {
  const [openingId, mode, lineId] = useRoute()
  const opening = openings.find((o) => o.id === openingId)

  // Klamry są konieczne: w nowym Chrome scrollTo zwraca wartość, a React uznałby ją za funkcję sprzątającą.
  useEffect(() => { window.scrollTo(0, 0) }, [openingId, mode])

  if (!opening) return <Home />
  const line = opening.lines.find((l) => l.id === lineId) ?? opening.lines[0]
  if (mode === 'nauka') return <Learn key={opening.id} opening={opening} line={line} />
  if (mode === 'trening') return <Practice key={line.id} opening={opening} line={line} />
  return <OpeningScreen opening={opening} />
}
