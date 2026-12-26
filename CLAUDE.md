Kod jest w `kod/`, a strona (GitHub Pages) działa z plików w głównym folderze gałęzi `main`.
Po każdej zmianie w `kod/` uruchom `cd kod && npm ci && npm run publikuj` i zatwierdź także pliki z głównego folderu. Bez tego zmiana nie pojawi się w telefonie.
Zmiany muszą trafić na `main`. Nie dodawaj GitHub Actions do publikacji.
