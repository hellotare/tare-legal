# Tare — Rechtliche Seiten (legal-site)

Statisches Seiten-Gerüst für **Datenschutzerklärung, Impressum und Nutzungsbedingungen**.
Im Tare-Stil (dunkel, Teal). **Alle Texte sind ehrliche Entwürfe** auf Basis von
`tare-regulatorische-leitplanken.md` — **keine Rechtsberatung**. Vor Veröffentlichung
fachlich prüfen lassen. `TODO`-Stellen ausfüllen.

## Dateien
- `index.html` — Landing + Disclaimer + Links
- `datenschutz.html` — Datenschutzerklärung (on-device-Architektur korrekt abgebildet)
- `impressum.html` — § 5 DDG / § 18 MStV (TODO: deine realen Daten)
- `agb.html` — Hinweis auf Apple Standard-EULA; eigene AGB erst bei Bezahlmodell
- `style.css` — gemeinsames Styling

## Auf GitHub Pages hosten (kostenlos)
1. Neues GitHub-Repo anlegen (z. B. `tare-legal`).
2. Inhalt dieses Ordners ins Repo pushen.
3. Repo → **Settings → Pages** → Source: `Deploy from a branch`, Branch `main`, Ordner `/ (root)`.
4. Nach ein paar Minuten ist die Seite unter
   `https://<dein-user>.github.io/tare-legal/` erreichbar.
   - URLs dann: `…/datenschutz.html`, `…/impressum.html`, `…/agb.html`
5. Optional: eigene Domain (z. B. `tare.app`) in Settings → Pages → Custom domain.

> GitHub Pages reicht rechtlich als Host. Wichtig ist der Inhalt, nicht der Server.
> Eigene Domain wirkt professioneller — fürs Einreichen reicht die `github.io`-URL.

## URLs in der App anpassen
Sobald die echten URLs stehen, in
`Tare/TareApp/App/Consent.swift` → `enum LegalText` setzen:

```swift
static let privacyURL = "https://<dein-user>.github.io/tare-legal/datenschutz.html"
static let imprintURL = "https://<dein-user>.github.io/tare-legal/impressum.html"
static let termsURL   = "https://<dein-user>.github.io/tare-legal/agb.html"
```

Aktuell stehen dort Platzhalter (`https://tare.app/...`). Dieselbe Privacy-URL trägst du
auch im **App Store Connect** ein (Pflichtfeld beim Einreichen).

---

## App-Store-Beschreibung — Entwurf (MDR-konform)

> Der App-Store-Text ist der riskanteste Ort für die Medizinprodukt-Einstufung.
> Dieser Entwurf bleibt strikt in der Wellness-Lane. Vor dem Einreichen die Checkliste unten durchgehen.

**Untertitel (max. 30 Zeichen):**
`Deine kognitive Tagesform`

**Beschreibung:**
```
Tare misst deine tägliche kognitive Tagesform mit kurzen Aufgaben aus der
kognitiven Forschung — und vergleicht sie mit deiner eigenen Baseline, nicht
mit irgendwelchen Normwerten.

• Miss in 3–5 Minuten am Tag deine Reaktion, Aufmerksamkeit und dein Gedächtnis.
• Sieh deinen Verlauf relativ zu deinem persönlichen Ausgangswert.
• Beobachte, wie Schlaf, HRV, Training oder Koffein mit deiner Tagesform
  zusammenhängen — beschreibend, nie wertend.
• Alles bleibt auf deinem iPhone. Kein Cloud-Konto, kein Tracking, keine Werbung.

Tare ist ein Wellness-Werkzeug zur Selbstbeobachtung. Es ist kein Medizinprodukt
und nicht dazu bestimmt, Erkrankungen zu diagnostizieren, zu behandeln, zu heilen
oder zu verhüten. Es ersetzt keine ärztliche Beratung.
```

- **App-Store-Kategorie:** Health & Fitness (NICHT „Medical").
- **Privacy-Policy-URL:** die gehostete `datenschutz.html`.
- **App Privacy / Datenschutz-Labels in App Store Connect:** wahrheitsgemäß ausfüllen —
  Daten werden „nicht erfasst" (on-device), kein Tracking.

### §8 Self-Check vor dem Einreichen (aus den Leitplanken)
- [ ] Keine Krankheit/Diagnose genannt (kein ADHS, Long-COVID, Demenz, Burnout …)
- [ ] Kein Medikament genannt
- [ ] Keine Überwachung/Vorhersage eines Gesundheitszustands behauptet
- [ ] Keine Verbesserung versprochen (kein train/boost/improve)
- [ ] Nicht von „Patienten" gesprochen
- [ ] „kein Medizinprodukt" sichtbar im Text
- [ ] Keine absoluten ms als Wahrheit — relativ zur eigenen Baseline
- [ ] Health-/Datenschutz-Hinweis vorhanden

> Eine einzige rote Antwort = nicht einreichen, erst umformulieren.
