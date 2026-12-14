# tutorial-demo

![Tests](https://github.com/nospen/tutorial-demo/actions/workflows/test.yml/badge.svg)

Übungsprojekt für das Tutorial [Git & GitHub im Team](https://github.com/nospen/github_tutorial): ein kleiner Notenrechner für den Browser.

## Starten

`index.html` im Browser öffnen. Wegen der JavaScript-Module am besten über einen kleinen lokalen Server, z. B. die Erweiterung „Live Server“ in VS Code.

## Entwickeln

```bash
npm install      # Abhängigkeiten installieren
npm test         # Tests ausführen
npm run lint     # HTML prüfen
```

Änderungen laufen über Branches und Pull Requests (GitHub Flow). GitHub Actions führt bei jedem Push und Pull Request die Tests aus.
