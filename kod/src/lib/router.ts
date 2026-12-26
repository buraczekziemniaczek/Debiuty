import { useSyncExternalStore } from 'react'

const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

/** Segmenty adresu po #/, np. #/wloska/nauka/evans → ['wloska', 'nauka', 'evans']. */
export function useRoute(): string[] {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

export const href = (...parts: string[]) => '#/' + parts.join('/')

/** Podmienia adres bez nowego wpisu w historii, żeby „wstecz” nie cofało po liniach. */
export function replaceRoute(...parts: string[]) {
  window.history.replaceState(null, '', href(...parts))
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
