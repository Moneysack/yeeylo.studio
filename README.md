# yeeylo.studio

Statische One-Page-Website mit drei unabhängigen, interaktiven Vanilla-JavaScript-Demos. Tailwind wird lokal kompiliert. Keine Laufzeit-CDNs, externen Fonts oder Backend-Abhängigkeiten.

## Lokal ansehen

`index.html` direkt öffnen oder `npm run dev` ausführen und http://127.0.0.1:4173 öffnen. Die HTML-Seiten und alle relativen Links funktionieren auch über `file://`. Audio benötigt einen bewussten Klick. Teilen/Zwischenablage hängen von Browser und sicherem Kontext ab; ein Text-Fallback ist vorhanden.

## Styles bauen und prüfen

`npm install`, dann `npm run build` und `npm test`. Die fertige Datei `assets/css/tailwind.css` gehört zum Deployment; es ist im Browser kein Tailwind-CDN nötig. Eigene Design-Regeln stehen in `assets/css/style.css`.

## Demos

- `demos/quiz.html`: fünf Fragen, Auswahl/Zurück-Navigation, optionales nicht versendendes Lead-Formular, individuelle Beispielberechnung und Neustart.
- `demos/game.html`: fünf Fragen je Person, verdeckte Antworten, Handy-Übergabe, echter Vergleich beider Antworten, Match-Score, Teilen und Neustart. „Philipp & Ina“ ist eine fiktive Branding-Edition.
- `demos/app.html`: dreiminütiges, lokal erzeugtes Fokus-Rauschen (keine Musik), Play/Pause, Seek, Sprungtasten, Lautstärke, Tages-Habits und echte Streak. Ein vollständig abgehakter Tag zählt, mehrere Klicks am selben Tag erhöhen die Streak nicht. Fortschritt liegt nur im Local Storage; Löschen per Button.

## Vor dem öffentlichen Launch

- Der Kalender ist wie angefragt ein Platzhalter unter `#termin`. Die Anfrage-Schaltfläche erklärt den Status und bietet E-Mail/Telefon an. Die konkrete Calendly-URL muss noch eingebaut werden, sobald sie vorliegt.
- Impressum: Die vom Betreiber gelieferten UG- und Adressangaben wurden übernommen. Handelsregisterstatus und HRB-Nummer müssen bestätigt, eine vergebene USt-ID ergänzt werden. Die Texte sind keine verbindlich geprüfte Rechtsberatung.
- Der Betreiber meldet die E-Mail-Adresse als derzeit nicht erreichbar. Erreichbarkeit von `jonas@yeeylo.de` bestätigen; Telefonnummer ist eingebaut.
- Datenschutz: tatsächlichen Hosting-Anbieter, Empfänger, Speicherfristen, Auftragsverarbeitung und eventuelle Drittlandverarbeitung vor Veröffentlichung ergänzen. Spätere CRM-/Kalender-Anbindungen entsprechend dokumentieren. Aktuell kein Tracking oder externes Embed.
- Die Preisangaben entsprechen dem Briefing. Umsatzsteuer-Ausweisung und finalen Leistungsumfang anhand des tatsächlichen Angebots ergänzen.
- Die 24–72h gelten ab abgestimmtem Briefing, vollständigen Inhalten und Anzahlung, nicht als uneingeschränkte Zusage für jede Individualentwicklung.

## Deployment

Vercel/Netlify: Projektverzeichnis importieren, vorhandene Konfiguration verwenden. Build: `npm run build`, Publish-/Output-Verzeichnis: `.`. Alternativ alle sechs HTML-Dateien, `demos/` und `assets/` als statische Website hochladen. Es wurde kein Hosting-Konto angelegt und keine Veröffentlichung durchgeführt.

Der ursprüngliche Ordner `index.html` wurde verlustfrei nach `_source-assets/` umbenannt; die beiden Originalbilder bleiben dort erhalten. Die korrekten Bildpfade sind `assets/images/logo.png` und `assets/images/robot.png`. Die acht beigefügten Referenzen liegen unter `assets/design-refs/`.

## Gestaltung und Referenzen

Farben: #0D0A1A, #F4FF45, #9B87F5. Systemschrift Arial/Helvetica als lokal verfügbare Annäherung an die nicht identifizierte Referenzschrift. Glass-Karten, dezentes Raster, Clay-Elemente und vorhandenes Roboterbild. Keine erfundenen Testimonials oder Conversion-Statistiken.

Mobbin wurde aktiv für Preisvergleich und Quiz-Interaktionen verwendet:
- [ClickUp Pricing](https://mobbin.com/sites/sections/b8b330d7-8dac-4d2c-ac3d-d5412910d809): vergleichbare Leistungsspalten.
- [Duolingo iOS Quiz](https://mobbin.com/screens/c5557d96-ba8a-42f6-a4ce-40fdb0c6d7a7): Fortschrittsbalken und große Antwortflächen, als strukturelle Referenz.

Rechtsgrundlagen: [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html), [Informationspflichten nach Art. 13/14 DSGVO](https://www.ms.niedersachsen.de/startseite/uber_uns/service_kontakt/informationspflichten_nach_art_13_14_dsgvo/daten-179087.html).
