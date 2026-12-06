# dsh-conversation-float

Die aktuelle Konversation in ein schwebendes Fenster innerhalb von DSH holen.

[English](../README.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português](README.pt.md) · [Русский](README.ru.md)

## Überblick

Das Plugin verschiebt die Konversation selbst in ein schwebendes Fenster innerhalb von DSH, statt eine zweite Kopie zu zeichnen. Tippen, Senden und Ansichtswechsel verhalten sich daher genau wie in der mittleren Spalte.

## Funktionen

- **Schwebendes Fenster**: Titelleiste zum Verschieben ziehen, rechte untere Ecke zum Größenändern ziehen, eigener Scrollbalken. Standard 450×720, mindestens 320×240; ein Fenster, das den sichtbaren Bereich verlassen würde, wird zurückgeholt.
- **Platz wechseln**: Titelleiste etwa 1,2 Sekunden gedrückt halten, um in die Zielzonen-Auswahl zu kommen, dann nach links, zur Mitte oder nach rechts ziehen. Links wird die Konversation verstaut, die Mitte schließt das Fenster und gibt sie zurück, rechts dockt sie als Tab der rechten Seitenleiste an.
- **Linke Taskleiste**: eine Zeile pro offenem Fenster. Ein Klick holt das Fenster zurück; beim Schließen verschwindet die Zeile.
- **Rechtes Dock**: die Konversation dockt als Tab in der rechten Seitenleiste an und wird mit dem Seitenleisten-Layout dieser Sitzung gespeichert. Ist die rechte Leiste eingeklappt, erscheint links ein Wiederherstellungseintrag mit dem Symbol der rechten Leiste; ein Klick wechselt zur Sitzung und klappt die rechte Leiste auf.
- **Mehrere Fenster**: ein Fenster pro Sitzung, ein Klick holt es nach vorn. Das Fenster einer nicht aktuellen Sitzung zeigt eine schreibgeschützte Aufzeichnung; nach vorn geholt bietet es „Zu dieser Konversation wechseln".
- **Oberfläche ausblenden**: solange ein Fenster existiert, schaltet die Schaltfläche in der Konversationskopfzeile zwischen „DSH ausblenden" und „DSH anzeigen" um und blendet die DSH-Oberfläche außerhalb des schwebenden Fensters aus; Esc holt sie zurück. Wird bei ausgeblendeter Oberfläche das letzte Fenster verstaut, kehrt die Oberfläche zurück und beide Seitenleisten werden eingeklappt.
- **Fenstergruppe**: Die Vier-Felder-Schaltfläche zwischen Minimieren und Schließen öffnet eine Feldauswahl mit zwei Spalten oder vier Feldern (oben links/rechts, unten links/rechts). Ein Klick setzt das aktuelle Fenster in das Feld; solange es nicht verschoben oder in der Größe geändert wird, bleibt es dort. Gemeinsame Kanten lassen sich ziehen: die Spaltentrennung und im Vier-Feld-Layout auch die Zeilentrennung. Bereits belegte oder teilweise belegte Felder bleiben gesperrt; zwei Fenster in einer Spalte sperren das ganze Spaltenfeld. Beim Ziehen bewegt sich nur eine Vorschau-Linie, die neuen Größen werden beim Loslassen angewendet, damit die Konversation nicht in jedem Frame neu umbrochen wird; nach dem letzten gruppierten Fenster kehren die Trennungen zur Mitte zurück, sodass die nächste Gruppe ausgerichtet startet.
- **Seitenleistenmenü**: links „Konversation hierher legen", rechts „Konversation hierher verschieben"; ist die Konversation bereits dort, wird der Eintrag ausgeblendet.
- **Oberflächensprachen**: Chinesisch, Englisch, Deutsch, Spanisch, Französisch, Japanisch, Portugiesisch, Russisch.

## Verwendung

| Aktion | Weg | Ergebnis |
| --- | --- | --- |
| Fenster öffnen | Fenstersymbol in der Konversationskopfzeile | legt ein Fenster an, wenn keines existiert; holt ein verstautes Fenster zurück; schaltet das Ausblenden um, wenn das Fenster auf dem Bildschirm ist |
| Verschieben | Titelleiste ziehen | das Fenster bewegt sich und bleibt immer im sichtbaren Bereich |
| Größe ändern | rechte untere Ecke ziehen | ändert Breite und Höhe |
| Gruppieren | Vier-Felder-Schaltfläche in der Titelleiste | öffnet die Auswahl für zwei Spalten oder vier Felder; Hover öffnet, Klick heftet |
| Gemeinsame Kante | die Linie zwischen belegten Feldern ziehen | eine Seite schrumpft, die Nachbarseite wächst |
| Verstauen | „—" in der Titelleiste | blendet das Fenster aus; die linke Taskleiste behält ihre Zeile |
| Schließen | „✕" in der Titelleiste | schließt den Tab; die Konversation kehrt in die mittlere Spalte zurück |
| Platz wechseln | Titelleiste etwa 1,2 s halten, dann ziehen | links: verstauen; Mitte: zurück; rechts: andocken |
| Oberfläche zurückholen | Esc | nur bei ausgeblendeter Oberfläche |

## Installation

Erfordert DSH 0.2.2 oder neuer und Node 18 oder neuer.

Desktop und Kommandozeile `dsh web` verwenden unterschiedliche Profile:

| Nutzung | Installationsbefehl |
| --- | --- |
| Desktop | `dsh plugin --profile desktop add dsh-conversation-float` |
| Kommandozeile `dsh web` | `dsh plugin --profile web add dsh-conversation-float` |

Alternativ direkt von npm installieren:

```bash
npm install dsh-conversation-float
```

Nach der Installation prüfen, dass `dsh-conversation-float` in `dsh.profile.bundles` des Profils steht (die Installation über die Plugin-Seite des Desktops erledigt das automatisch), dann DSH neu starten.

## Implementierung

- Verschoben wird die übergeordnete Spalte, die die Konversation trägt, nicht der Konversationsknoten selbst. Dasselbe Dokument und derselbe React-Root halten Ereignisse und Eingaben verbunden.
- Durch das Verschieben wird der Lexical-Editor hinter dem Eingabefeld vom `persistDraft` der Shell getrennt; das äußert sich als „Tippen geht, Senden nicht". Das Plugin ruft nach jeder Layoutänderung erneut `setRootElement` auf und stellt den Draft-Writer nur wieder her, wenn der Slot leer ist.
- Aktualisierungen werden von der Sitzungsliste, einem MutationObserver im Hauptbereich (200-ms-Drosselung) und frame-weise geprüften Bedingungen ausgelöst; kein Polling. Der einzige feste Timer ist das 1,2-Sekunden-Halten.
- Fensterrechtecke liegen nur im Speicher. Ein aus localStorage wiederhergestellter Schnappschuss der rechten Seitenleiste, der einen Tab aus einem früheren Lauf enthält, wird beim Start gelöscht.
- Diagnose: `window.__dshSessionWindow.diag()`. Testeinstiege, die die Konversation verschieben, sind nur mit `?dshFloatDebug=1` in der Adresse verfügbar.

## Kompatibilität

- DSH 0.2.2 oder neuer, unter 1.0; Node 18 oder neuer.
- Keine Konfigurationsoptionen.
- Nutzt einige nicht veröffentlichte DSH-Interna; nach einem großen DSH-Upgrade kann eine Anpassung nötig sein.

## Lizenz

MIT © gosutry
