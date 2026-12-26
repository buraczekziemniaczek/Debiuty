import { Header } from '../components/Header'
import type { Opening } from '../data/types'
import { href } from '../lib/router'

export const OpeningScreen = ({ opening: o }: { opening: Opening }) => (
  <div className="page">
    <Header title={o.name} back={href()} />
    <main className="about">
      <p className="lead">{o.intro}</p>
      <h2>Wybierz linię</h2>
      <ul className="line-cards">
        {o.lines.map((l) => (
          <li key={l.id}>
            <b>{l.name}</b>
            <p>{l.idea}</p>
            <div className="actions">
              <a className="primary" href={href(o.id, 'nauka', l.id)} aria-label={`Nauka: ${l.name}`}>Nauka</a>
              <a href={href(o.id, 'trening', l.id)} aria-label={`Trening: ${l.name}`}>Trening</a>
            </div>
          </li>
        ))}
      </ul>
      <h2>Podejście</h2>
      <p>{o.approach}</p>
      <h2>Na czym się skupić</h2>
      <ul>{o.focus.map((t) => <li key={t}>{t}</li>)}</ul>
      <h2>Twój plan</h2>
      <p>{o.ownPlan}</p>
      <h2>Plan przeciwnika</h2>
      <p>{o.opponentPlan}</p>
      <h2>Typowe błędy</h2>
      <ul>{o.mistakes.map((t) => <li key={t}>{t}</li>)}</ul>
    </main>
  </div>
)
