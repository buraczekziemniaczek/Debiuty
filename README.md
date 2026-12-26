# Debiuty szachowe

Aplikacja na telefon do nauki debiutów: https://buraczekziemniaczek.github.io/Debiuty/

- główny folder: gotowa aplikacja, z niej działa strona (nie edytować ręcznie)
- `kod/`: kod źródłowy

## Ustawienie strony (raz)
Settings → Pages → Source: **Deploy from a branch** → `main` → `/ (root)` → Save.

## Zmiany w aplikacji
Zmieniaj pliki w `kod/`, a potem uruchom i wyślij wszystko na gałąź `main`:
```
cd kod
npm ci
npm run publikuj
```
Nowy debiut: plik w `kod/src/data/` na wzór `italian.ts`, dopisany w `kod/src/data/index.ts`.
