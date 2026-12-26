import type { ReactNode } from 'react'
import { Icon } from './Icon'

export const Header = ({ title, back, children }: { title: string; back: string; children?: ReactNode }) => (
  <header className="header">
    <a className="icon-btn" href={back} aria-label="Wstecz">
      <Icon name="back" />
    </a>
    <h1>{title}</h1>
    <div className="header-actions">{children}</div>
  </header>
)
