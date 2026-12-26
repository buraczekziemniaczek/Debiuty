import { useRef, useState } from 'react'

async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/** Przenoszenie bieżącej pozycji do innej aplikacji, np. z silnikiem. */
export function ExportFen({ fen }: { fen: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [status, setStatus] = useState('')

  const share = async () => {
    try {
      await navigator.share({ text: fen })
      dialog.current?.close()
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setStatus('Nie udało się udostępnić. Użyj „Kopiuj”.')
    }
  }

  return (
    <>
      <button
        type="button"
        className="fen-btn"
        aria-label="Eksportuj pozycję jako FEN"
        onClick={() => {
          setStatus('')
          dialog.current?.showModal()
        }}
      >
        FEN
      </button>
      <dialog ref={dialog} className="sheet" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div className="sheet-body">
          <h2>Eksport pozycji</h2>
          <p className="muted">Wklej ten zapis w aplikacji z silnikiem.</p>
          <code>{fen}</code>
          <p className="status" role="status">{status}</p>
          <div className="actions">
            <button
              type="button"
              className="primary"
              onClick={async () => setStatus((await copy(fen)) ? 'Skopiowano' : 'Nie udało się skopiować. Przytrzymaj zapis powyżej i skopiuj ręcznie.')}
            >
              Kopiuj
            </button>
            {'share' in navigator && (
              <button type="button" onClick={share}>Udostępnij</button>
            )}
            <button type="button" onClick={() => dialog.current?.close()}>Zamknij</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
