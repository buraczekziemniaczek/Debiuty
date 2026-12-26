// Kopiuje gotową aplikację z kod/dist do głównego folderu repozytorium (stamtąd działa strona).
import { cpSync, rmSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const dist = fileURLToPath(new URL('./dist/', import.meta.url))
const cel = fileURLToPath(new URL('../', import.meta.url))
rmSync(cel + 'assets', { recursive: true, force: true })
for (const f of readdirSync(cel)) if (/^workbox-.*\.js$/.test(f)) rmSync(cel + f)
cpSync(dist, cel, { recursive: true })
console.log('Gotowa aplikacja skopiowana do głównego folderu.')
