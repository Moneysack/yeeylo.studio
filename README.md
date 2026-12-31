# yeeylo.studio

Statische One-Page-Website mit drei unabhängigen, interaktiven Vanilla-JavaScript-Demos. Tailwind wird lokal kompiliert. Keine externen Fonts oder eigenen Backend-Abhängigkeiten. Die Terminbuchung lädt das offizielle Cal.com-Embed.

## Lokal ansehen

`index.html` direkt öffnen oder `npm run dev` ausführen und http://127.0.0.1:4173 öffnen. Die HTML-Seiten und alle relativen Links funktionieren auch über `file://`. Audio benötigt einen bewussten Klick. Teilen/Zwischenablage hängen von Browser und sicherem Kontext ab; ein Text-Fallback ist vorhanden.

## Styles bauen und prüfen

`npm install`, dann `npm run build` und `npm test`. Die fertige Datei `assets/css/tailwind.css` gehört zum Deployment; es ist im Browser kein Tailwind-CDN nötig. Eigene Design-Regeln stehen in `assets/css/style.css`.

## Demos

- `demos/quiz.html`: fünf Fragen, Auswahl/Zurück-Navigation, optionales nicht versendendes Lead-Formular, individuelle Beispielberechnung und Neustart.
- `demos/game.html`: fünf Fragen je Person, verdeckte Antworten, Handy-Übergabe, echter Vergleich beider Antworten, Match-Score, Teilen und Neustart. „Philipp & Ina“ ist eine fiktive Branding-Edition.
- `demos/app.html`: dreiminütiges, lokal erzeugtes Fokus-Rauschen (keine Musik), Play/Pause, Seek, Sprungtasten, Lautstärke, Tages-Habits und echte Streak. Ein vollständig abgehakter Tag zählt, mehrere Klicks am selben Tag erhöhen die Streak nicht. Fortschritt liegt nur im Local Storage; Löschen per Button.

## Vor dem öffentlichen Launch

- Unter `#termin` ist der offizielle Cal.com-Inline-Kalender für `jonas-yeeylo-studio/15min` eingebunden, mit direktem 15-Minuten-Link als Fallback. Alle Termin-CTAs heißen „Termin vereinbaren“. Der Kalender wird beim Annähern an die Termin-Sektion geladen; Layout und Farbe werden über `assets/js/cal.js` konfiguriert.
- Impressum: Die vom Betreiber gelieferten UG- und Adressangaben wurden übernommen. Handelsregisterstatus und HRB-Nummer müssen bestätigt, eine vergebene USt-ID ergänzt werden. Die Texte sind keine verbindlich geprüfte Rechtsberatung.
- Kontaktadresse auf allen Seiten: `jonas@yeeylo-studio.website`.
- Datenschutz: tatsächlichen Hosting-Anbieter, Empfänger, Speicherfristen, Auftragsverarbeitung und eventuelle Drittlandverarbeitung vor Veröffentlichung ergänzen. Die Datenschutzhinweise beschreiben die Cal.com-Einbindung; konkrete Konto-Konfiguration, Empfänger und Auftragsverarbeitung prüfen. Spätere CRM-Anbindungen entsprechend dokumentieren. Kein eigenes Tracking.
- Die Preisangaben entsprechen dem Briefing. Umsatzsteuer-Ausweisung und finalen Leistungsumfang anhand des tatsächlichen Angebots ergänzen.
- Die 24 Stunden gelten ab abgestimmtem Briefing, vollständigen Inhalten und Anzahlung, nicht als uneingeschränkte Zusage für jede Individualentwicklung.

## Deployment

Vercel/Netlify: Projektverzeichnis importieren, vorhandene Konfiguration verwenden. Build: `npm run build`, Publish-/Output-Verzeichnis: `.`. Alternativ alle sechs HTML-Dateien, `demos/` und `assets/` als statische Website hochladen. Es wurde kein Hosting-Konto angelegt und keine Veröffentlichung durchgeführt.

Der ursprüngliche Ordner `index.html` wurde verlustfrei nach `_source-assets/` umbenannt; die beiden Originalbilder bleiben dort erhalten. Die korrekten Bildpfade sind `assets/images/logo.png` und `assets/images/robot.png`. Die acht beigefügten Referenzen liegen unter `assets/design-refs/`.

## Gestaltung und Referenzen

Dunkle Grundfarbe #0D0A1A mit zurückhaltenden Lavendel-Flächen. Neongelb #F4FF45 kennzeichnet CTAs, Preise und ausgewählte Überschriften. Alle sechs Seiten nutzen den gemeinsamen Grid-, Glow- und Glass-Stil aus `assets/css/lively.css`. Die Leistungen stehen in einem asymmetrischen Bento-Grid mit HTML-UI-Vorschauen. Systemschrift Arial/Helvetica, kompakte Haarlinien und ein einzelner Buchungsbereich. Das Roboterbild wird als 13,7-KB-WebP mit dem unveränderten PNG als Fallback ausgeliefert. Die gemeinsamen Anpassungen für Startseite, Demos und Rechtstext-Seiten stehen in `assets/css/studio.css`.

Mobbin wurde aktiv für Preisvergleich und Quiz-Interaktionen verwendet:
- [ClickUp Pricing](https://mobbin.com/sites/sections/b8b330d7-8dac-4d2c-ac3d-d5412910d809): vergleichbare Leistungsspalten.
- [Duolingo iOS Quiz](https://mobbin.com/screens/c5557d96-ba8a-42f6-a4ce-40fdb0c6d7a7): Fortschrittsbalken und große Antwortflächen, als strukturelle Referenz.

Rechtsgrundlagen: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [Informationspflichten nach Art. 13/14 DSGVO](https://www.ms.niedersachsen.de/startseite/uber_uns/service_kontakt/informationspflichten_nach_art_13_14_dsgvo/daten-179087.html).
