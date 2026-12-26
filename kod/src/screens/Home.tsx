import { useState } from 'react'
import { OpeningTile } from '../components/OpeningTile'
import { openings } from '../data'
import type { Opening } from '../data/types'

const FILTERS: { id: string; label: string; test: (o: Opening) => boolean }[] = [
  { id: 'all', label: 'Wszystkie', test: () => true },
  { id: 'white', label: 'Dla białych', test: (o) => o.side === 'w' },
  { id: 'black', label: 'Dla czarnych', test: (o) => o.side === 'b' },
  { id: 'aggressive', label: 'Agresywne', test: (o) => o.styles.includes('aggressive') },
  { id: 'calm', label: 'Spokojne', test: (o) => o.styles.includes('calm') },
]

export function Home() {
  // Filtr przetrwa powrót z ekranu debiutu, ale nie zamknięcie aplikacji.
  const [filterId, setFilterId] = useState(() => sessionStorage.getItem('filter') ?? 'all')
  const filter = FILTERS.find((f) => f.id === filterId) ?? FILTERS[0]
  const shown = openings.filter(filter.test)

  return (
    <div className="page">
      <div className="home-top">
        <h1>Debiuty</h1>
        <div className="filters" role="group" aria-label="Filtr debiutów">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={f === filter}
              onClick={() => {
                sessionStorage.setItem('filter', f.id)
                setFilterId(f.id)
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      {shown.length ? (
        <main className="tiles">{shown.map((o) => <OpeningTile key={o.id} opening={o} />)}</main>
      ) : (
        <main className="empty">
          <b>Wkrótce</b>
          <p>W tej grupie nie ma jeszcze debiutów.</p>
        </main>
      )}
    </div>
  )
}
