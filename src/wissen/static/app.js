/* Wissen! – web UI (vanilla JS, Fundamental Styles) */
'use strict';

// ------------------------------------------------------------------ i18n

const I18N = {
  de: {
    "api.keys": "API-Schlüssel",
    "api.keys.hint": "Jedes Programm bekommt seinen eigenen Schlüssel, dann lässt sich einer allein widerrufen. „Lesen und schreiben“ öffnet alles wie ein Administrator, „Nur lesen“ zeigt alle Bereiche, ändert aber nichts.",
    "api.col.name": "Name",
    "api.col.right": "Recht",
    "api.col.made": "Angelegt",
    "api.col.last": "Zuletzt benutzt",
    "api.none2": "Noch kein Schlüssel. Die API geht dann nur mit angemeldetem Browser.",
    "api.name.ph": "Name, z. B. Claude oder Home Assistant",
    "api.right.write": "Lesen und schreiben",
    "api.right.read": "Nur lesen",
    "api.add": "Schlüssel anlegen",
    "api.fresh": "Das ist der neue Schlüssel. Jetzt kopieren – er wird nur einmal gezeigt.",
    "api.never": "noch nie",
    "api.renew": "Neu erzeugen",
    "api.renew.q": "Neuen Schlüssel für „{name}“ erzeugen? Der bisherige gilt sofort nicht mehr.",
    "api.del.q2": "Schlüssel „{name}“ löschen? Programme, die ihn benutzen, kommen dann nicht mehr hinein.",
    "api.saved": "„{name}“ gespeichert.",
    "err.a key with this name exists": "Einen Schlüssel mit diesem Namen gibt es schon.",
    "err.name must have 1 to 60 characters": "Der Name braucht 1 bis 60 Zeichen.",
    "kind.all": "Seiten und PDFs",
    "kind.pages": "Nur Seiten",
    "kind.pdfs": "Nur PDFs",
    "kind.page": "Seite",
    "kind.pdf": "PDF",
    "page.source": "Markdown",
    "login.user": "Benutzer",
    "login.pass": "Passwort",
    "login.submit": "Anmelden",
    "login.error": "Anmeldung fehlgeschlagen.",
    "app.logout": "Abmelden",
    "search.placeholder": "Suchen …",
    "list.recursive": "mit Unterordnern",
    "list.empty": "Keine Dokumente.",
    "list.more": "Mehr laden",
    "shelf.list": "Liste",
    "shelf.shelf": "Regal",
    "shelf.switch": "Diesen Ordner als Liste oder als Regal mit Titelbildern zeigen",
    "shelf.sort": "Reihenfolge im Regal",
    "shelf.sort.titleasc": "Titel A–Z",
    "shelf.sort.titledesc": "Titel Z–A",
    "shelf.sort.datedesc": "Neueste zuerst",
    "shelf.sort.dateasc": "Älteste zuerst",
    "col.date": "Datum",
    "col.title": "Titel",
    "col.area": "Bereich",
    "sort.by": "Nach {col} sortieren",
    "home.tip": "Zur Startseite",
    "sort.best": "Beste Treffer zuerst",
    "sort.best.tip": "Suchergebnisse nach Übereinstimmung statt nach Datum ordnen – Treffer im Titel stehen oben",
    "pv.open": "Öffnen",
    "pv.download": "Herunterladen",
    "pv.none": "Für diesen Dateityp gibt es keine Vorschau.",
    "pv.bottom": "Lesebereich unten anzeigen",
    "pv.right": "Lesebereich rechts anzeigen",
    "pv.lay.bottom": "Unten",
    "pv.lay.right": "Rechts",
    "pv.gofolder": "Im Ordnerbaum zeigen",
    "st.trash": "Papierkorb",
    "st.trash.days": "Endgültig löschen nach",
    "st.trash.unit": "Tagen",
    "st.trash.hint": "Gelöschte Dokumente liegen im Papierkorb (.papierkorb im Archiv). Nach dieser Frist löscht Wissen! sie einmal am Tag endgültig. 0 heißt: nie.",
    "acc.lang": "Sprache",
    "acc.lang.hint": "Gilt für dieses Konto auf allen Geräten.",
    "set.general": "Allgemein",
    "set.connections": "Verbindungen",
    "set.about": "Über",
    "gen.theme": "Farbschema",
    "gen.theme.system": "Auto (wie das System)",
    "gen.theme.light": "Hell",
    "gen.theme.dark": "Dunkel",
    "gen.theme.hint": "Gilt für diesen Browser. Der Knopf oben in der Leiste schaltet ebenfalls um.",
    "acc.pw": "Passwort",
    "acc.new.hint": "Mindestens zwölf Zeichen. Andere Geräte werden danach abgemeldet.",
    "st.archive.q": "Archivordner auf {path} umstellen? Wissen! liest danach diesen Ordner ein.",
    "usr.resettotp.label": "Zweiten Faktor zurücksetzen",
    "usr.resettotp.hint": "Wenn das Telefon verloren ist. Das Konto richtet ihn danach neu ein.",
    "ai.mcp.moved": "Den Zugang für KI-Assistenten (MCP) findest du unter",
    "sec.nets.label": "Adressbereiche",
    "about.license": "Lizenz",
    "about.license.hint": "Freie Software: Du darfst Wissen! nutzen, ändern und weitergeben. Wer eine geänderte Fassung für andere betreibt, muss deren Quelltext offenlegen.",
    "about.links": "Mehr dazu",
    "about.manual": "Anleitung",
    "about.source": "Quelltext",
    "tree.all": "Alle Ordner",
    "tree.root": "Hauptordner",
    "tree.expand": "Alle aufklappen",
    "tree.collapse": "Alle zuklappen",
    "tree.newfolder": "Neuer Ordner",
    "fm.menu": "Ordner-Menü",
    "fm.new": "Neuer Ordner",
    "fm.sub": "Neuer Unterordner",
    "fm.page": "Neue Seite hier",
    "fm.rename": "Umbenennen",
    "fm.move": "Verschieben",
    "fm.delete": "Löschen",
    "fm.name": "Name",
    "fm.name.ph": "z. B. Küche – mit / auch mehrere Ebenen",
    "fm.in": "Wird angelegt in: {where}",
    "fm.to": "Neuer Ort",
    "fm.toarea": "Ziel-Bereich",
    "fm.to.ph": "z. B. Haushalt/Küche",
    "fm.move.text": "Der Ordner zieht mit allem um, was darin liegt. Links auf seine Seiten werden angepasst.",
    "fm.ok.new": "Anlegen",
    "fm.ok.rename": "Umbenennen",
    "fm.ok.move": "Verschieben",
    "fm.ok.delete": "Löschen",
    "fm.del.title": "Ordner löschen",
    "fm.del.text": "„{folder}“ ist leer und wird entfernt (leere Unterordner mit).",
    "fm.del.full": "In „{folder}“ liegen noch Dokumente. Nur leere Ordner lassen sich löschen.",
    "fm.made": "Ordner „{folder}“ angelegt.",
    "fm.moved": "Ordner „{folder}“: {n} Dokumente umgezogen.",
    "fm.moved.one": "Ordner „{folder}“: 1 Dokument umgezogen.",
    "fm.moved.none": "Ordner „{folder}“ umgezogen.",
    "fm.deleted": "Ordner „{folder}“ gelöscht.",
    "err.folder exists": "Diesen Ordner gibt es dort schon.",
    "err.folder not found": "Den Ordner gibt es nicht mehr.",
    "err.folder not empty": "Im Ordner liegen noch Dokumente.",
    "err.folder name missing": "Bitte einen Namen für den Ordner eingeben.",
    "err.a folder cannot go into itself": "Ein Ordner kann nicht in sich selbst verschoben werden.",
    "list.search": "Suche",
    "tags.title": "Tags",
    "tags.ph": "Tag …",
    "tags.new": "+ Tag",
    "tags.add": "Tag hinzufügen",
    "tags.remove": "Tag entfernen",
    "tags.clearsel": "Auswahl aufheben",
    "tags.selall": "Alle auswählen",
    "tags.sel": "{n} ausgewählt",
    "tags.filter": "Tag",
    "tags.done": "{n} Dokument(e) geändert.",
    "tags.del": "Tag entfernen",
    "status.docs": "{n} Dokumente",
    "status.scan": "eingelesen {t}",
    "status.scanning": "liest ein …",
    "count.of": "{n} von {total}",
    "area.none": "(ohne)",
    "status.texts": "Texte {done}/{total}",
    "upd.btn": "Neue Version {v}",
    "upd.title": "Neue Version {v}",
    "upd.intro": "Installiert ist Version {cur}. Deine Dokumente und Einstellungen bleiben beim Update erhalten – sie liegen in deinen Ordnern und im Datenordner, nicht im Container.",
    "upd.how": "So aktualisierst du",
    "upd.notes": "Was ist neu",
    "upd.release": "Alle Änderungen ↗",
    "upd.close": "Schließen",
    "upd.unraid": "Reiter Docker, beim Container auf „update ready“ klicken und „Apply update“ wählen.",
    "upd.syno": "Container Manager → Image → beim Image von Wissen! „Update verfügbar“ → Aktualisieren.",
    "upd.compose": "im Ordner mit der compose.yml",
    "upd.card": "Neue Versionen",
    "upd.f.on": "Einmal am Tag nach neuen Versionen sehen",
    "upd.f.hint": "Wissen! fragt dafür bei version.worldgate.de nach. Übertragen werden nur App-Name, installierte Version und Installationsart (z. B. Docker) – keine Kennung, keine Dokumente, keine Namen. Dort werden nur Tagessummen gezählt. Dauerhaft abschalten lässt es sich auch mit VERSIONSPRUEFUNG=0.",
    "upd.f.locked": "Abgeschaltet über VERSIONSPRUEFUNG=0.",
    "upd.check": "Jetzt prüfen",
    "upd.checked": "Geprüft.",
    "upd.state.new": "Version {v} ist verfügbar (installiert: {cur}).",
    "upd.state.ok": "Aktuell: Version {cur} (zuletzt geprüft am {d}).",
    "upd.state.never": "Installiert: Version {cur}. Noch nicht geprüft.",
    "upd.state.err": "Die letzte Prüfung am {d} hat nicht geklappt (kein Internet?). Wissen! versucht es morgen wieder.",
    "upd.state.off": "Installiert: Version {cur}. Die Prüfung ist aus.",
    "set.title": "Einstellungen",
    "set.account": "Mein Konto",
    "set.users": "Benutzer",
    "set.system": "System",
    "set.ai": "KI",
    "set.back": "← Zurück zum Archiv",
    "set.storage": "Ablage",
    "st.intro": "Wo das Archiv liegt, wie lange der Papierkorb aufbewahrt und wie die Bereiche heißen. Für den Archivordner stehen die Ordner zur Auswahl, die dem Container zur Verfügung stehen.",
    "st.area.new": "Neuer Bereich",
    "st.area.name.ph": "Kurzname, z. B. haus",
    "st.area.label.ph": "Anzeigename, z. B. Haus Musterweg",
    "st.area.add": "Bereich anlegen",
    "st.area.hint2": "Ein Bereich ist ein Hauptordner im Archiv und muss keinem Konto gehören. Wer ihn sehen oder befüllen darf, legst du danach unter Benutzer fest.",
    "st.area.added": "Bereich „{name}“ angelegt. Rechte vergibst du unter Einstellungen → Benutzer.",
    "st.area.del": "Leeren Bereich entfernen",
    "st.area.del.q": "Leeren Bereich „{name}“ entfernen?",
    "err.invalid area name": "Kurzname: Kleinbuchstaben, Ziffern, Punkt, Binde- oder Unterstrich.",
    "err.area exists": "Diesen Bereich gibt es schon.",
    "err.area contains documents": "In diesem Bereich liegen Dokumente, er lässt sich nicht entfernen.",
    "dm.menu": "Dokument-Menü",
    "dm.open": "Öffnen",
    "dm.download": "Herunterladen",
    "dm.folder": "Im Ordnerbaum zeigen",
    "toc.btn": "Inhalt",
    "toc.title": "Inhalt",
    "toc.none": "Für dieses Heft gibt es noch kein Inhaltsverzeichnis.",
    "toc.make": "Mit KI erstellen",
    "toc.redo": "Neu erstellen",
    "toc.busy": "Die KI blättert „{title}“ durch …",
    "toc.all": "Inhalte erstellen",
    "toc.all.tip": "Inhaltsverzeichnisse für alle Hefte in diesem Regal, die noch keins haben (KI)",
    "toc.all.none": "Alle Hefte hier haben schon ein Inhaltsverzeichnis.",
    "toc.all.q": "Für {n} Hefte ein Inhaltsverzeichnis erstellen? Das kostet etwa {cost} und dauert pro Heft rund eine halbe Minute.",
    "toc.all.busy": "Inhalt {n} von {total}: {title} …",
    "toc.all.done": "{n} Inhaltsverzeichnisse erstellt.",
    "toc.all.stopped": "Nach {n} Heften angehalten:",
    "err.Vikunja is not set up": "Vikunja ist noch nicht eingerichtet (Einstellungen → Verbindungen).",
    "err.no Vikunja project chosen": "In den Einstellungen ist noch kein Vikunja-Projekt gewählt.",
    "err.Vikunja refused the token": "Vikunja lehnt den Token ab – abgelaufen oder ohne die nötigen Rechte?",
    "err.Vikunja cannot be reached": "Vikunja ist nicht erreichbar.",
    "err.address must start with https://": "Die Adresse muss mit https:// beginnen.",
    "err.only for PDFs": "Das geht nur bei PDFs.",
    "err.the text of this PDF is not read yet": "Der Text dieser PDF ist noch nicht gelesen – bitte gleich noch einmal versuchen.",
    "err.the text of this document is not read yet": "Der Text dieses Dokuments ist noch nicht gelesen – bitte gleich noch einmal versuchen.",
    "err.this area is never sent to the AI": "Dieser Bereich geht nie an die KI (Einstellungen → KI).",
    "err.only links": "Nur Links sind erlaubt.",
    "err.unknown item": "Diese Datei liegt nicht mehr im Eingang.",
    "mt.menu": "Wartung nach Vikunja",
    "mt.title": "Wartung: {title}",
    "mt.busy": "Die KI sucht die Wartungsarbeiten heraus …",
    "mt.none": "In diesem Dokument hat die KI keine wiederkehrenden Wartungsarbeiten gefunden.",
    "mt.intro": "Anhaken, was du in Vikunja haben willst. Intervall und erster Termin lassen sich ändern; ohne Intervall wird es eine einmalige Aufgabe.",
    "mt.every": "alle",
    "mt.first": "zuerst am",
    "mt.u.d": "Tage",
    "mt.u.w": "Wochen",
    "mt.u.m": "Monate",
    "mt.u.y": "Jahre",
    "mt.create": "In Vikunja anlegen",
    "mt.done": "{n} Aufgabe(n) in Vikunja angelegt.",
    "mt.open": "In Vikunja öffnen",
    "vk.title": "Aufgaben in Vikunja",
    "vk.url": "Adresse",
    "vk.token": "API-Token",
    "vk.project": "Projekt für die Aufgaben",
    "vk.save": "Speichern und prüfen",
    "vk.token.set": "Ein Token ist hinterlegt. Leer lassen, um ihn zu behalten.",
    "vk.token.none": "Noch kein Token hinterlegt.",
    "vk.project.pick": "– Projekt wählen –",
    "vk.ok": "Verbunden. Die Wartung landet im gewählten Projekt.",
    "vk.pick": "Verbunden – jetzt noch das Projekt wählen.",
    "vk.hint": "Wartung aus Anleitungen und Spickzetteln wird zu wiederkehrenden Aufgaben in Vikunja (Menü ⋯ → „Wartung nach Vikunja“). Den Token legst du in Vikunja unter Einstellungen → API-Tokens an, mit dem Recht, Aufgaben anzulegen und Projekte zu lesen.",
    "cs.menu": "Spickzettel (KI)",
    "cs.busy": "Die KI liest „{title}“ und schreibt einen Spickzettel – das dauert etwa eine halbe Minute …",
    "qr.title": "QR-Aufkleber",
    "qr.label": "Beschriftung",
    "qr.page": "Auf Seite öffnen (leer = gemerkte Stelle)",
    "qr.size": "Größe",
    "qr.small": "Klein (25 mm)",
    "qr.medium": "Mittel (40 mm)",
    "qr.large": "Groß (60 mm)",
    "qr.copy": "Link kopieren",
    "qr.copied": "Link kopiert.",
    "qr.print": "Drucken",
    "qr.popup": "Das Druckfenster wurde blockiert – bitte Pop-ups für Wissen! erlauben.",
    "start.pinned": "Angepinnt",
    "start.recent": "Zuletzt geändert",
    "start.all": "Alle Dokumente →",
    "start.nopins": "Noch nichts angepinnt. Über den Stern an einem Dokument oder das Menü ⋯ in der Liste heftest du es hier an.",
    "start.norecent": "Noch keine Dokumente.",
    "start.changed": "geändert {d}",
    "sh.claim": "Was möchtest du wissen?",
    "sh.ph.search": "Suchen …",
    "sh.ph.ask": "Suchen oder eine Frage stellen …",
    "sh.go": "Los",
    "sh.morning": "Guten Morgen, {name}.",
    "sh.day": "Hallo, {name}.",
    "sh.evening": "Guten Abend, {name}.",
    "sh.hello": "Hallo.",
    "sh.docs": "Dokumente",
    "sh.inbox": "im Eingang",
    "sh.pins": "angepinnt",
    "start.areas": "Bereiche",
    "start.area.n": "{n} Dokumente",
    "ed.edit": "Bearbeiten",
    "ed.save": "Speichern",
    "ed.done": "Fertig",
    "ed.cancel": "Abbrechen",
    "ed.preview": "Vorschau",
    "ed.src": "Quelltext",
    "ed.dirty": "Ungespeicherte Änderungen",
    "ed.saved": "Gespeichert",
    "ed.saving": "Speichert …",
    "ed.discard": "Die ungespeicherten Änderungen verwerfen?",
    "live.changed": "Diese Seite wurde inzwischen anderswo geändert.",
    "live.gone": "Diese Seite wurde inzwischen anderswo verschoben oder gelöscht.",
    "page.chartError": "Das Diagramm lässt sich nicht zeichnen – hier sein Text.",
    "page.chartZoom": "Antippen: volle Größe oder wieder an die Breite angepasst",
    "ord.title": "Aufstellungen aus Ordnung!",
    "ord.hint": "Ein Codeblock ```ordnung mit der Zeile „mappe: Name“ zeigt die Aufstellung einer Mappe aus Ordnung! – live, mit den Rechten der Person, die die Seite liest (gleicher Benutzername in beiden Apps). Den Schlüssel legst du in Ordnung! unter Einstellungen → Verbindungen an, mit dem Recht „Andere App“. Er bleibt auf diesem Server.",
    "ord.url": "Adresse",
    "ord.link": "Adresse für Links (falls anders)",
    "ord.token": "Schlüssel",
    "ord.ok": "Verbunden – du siehst dort {n} Mappen.",
    "ord.noMappe": "Im Ordnung!-Block fehlt die Mappe (Zeile „mappe: …“).",
    "ord.loading": "Aufstellung „{name}“ wird aus Ordnung! geholt …",
    "ord.failed": "Die Aufstellung „{name}“ lässt sich nicht aus Ordnung! holen:",
    "ord.empty": "In dieser Mappe liegt nichts (oder nichts, was du sehen darfst).",
    "ord.date": "Datum",
    "ord.doc": "Dokument",
    "ord.sum": "Summe",
    "ord.sumOf": "Summe ({n} von {m} mit Betrag)",
    "ord.caption": "Mappe „{name}“ aus {src} · {n} Dokumente · Stand {when}",
    "ord.caption1": "Mappe „{name}“ aus {src} · 1 Dokument · Stand {when}",
    "ord.with": "nur mit „{tag}“",
    "ord.without": "nur ohne „{tag}“",
    "ord.editHint": "Werte anklicken zum Ändern",
    "ord.editTip": "Anklicken, neuen Wert eingeben, Enter speichert in Ordnung!, Esc bricht ab",
    "ord.saved": "{field} von „{doc}“ ist jetzt {value} – in Ordnung! gespeichert.",
    "ord.emptyValue": "leer",
    "ord.undo": "Rückgängig",
    "ord.undone": "Zurückgenommen – in Ordnung! steht wieder der Wert von vorher.",
    "ord.undoneN": "Zurückgenommen – in Ordnung! stehen wieder die {n} Werte von vorher.",
    "ord.undoneSome": "Zurückgenommen: {n} von {all}. Die übrigen wurden inzwischen woanders geändert und bleiben, wie sie sind.",
    "err.nothing to take back": "Es gibt keine Änderung, die sich zurücknehmen lässt.",
    "err.page too long for the AI": "Die Seite ist zu lang für die KI.",
    "err.page changed meanwhile": "Die Seite wurde inzwischen geändert – bitte den Auftrag neu ausführen.",
    "kt.btn": "KI",
    "kt.tip": "Der KI sagen, was sie mit dieser Seite tun soll",
    "kt.tipPdf": "Der KI eine Frage zu diesem Dokument stellen",
    "kt.title": "KI-Auftrag: {title}",
    "kt.titlePdf": "Frage an die KI: {title}",
    "kt.intro": "Schreib in eigenen Worten, was die KI tun soll – etwa „Rechtschreibung prüfen“, „fasse zusammen“ oder „setze den Betrag der Rechnung vom März auf 120 €“. Die KI macht einen Vorschlag. Gespeichert wird erst, wenn du ihn übernimmst.",
    "kt.introRead": "Du darfst diese Seite nur lesen: Die KI beantwortet Fragen dazu, ändern kann sie nichts.",
    "kt.introPdf": "Ein PDF ändert die KI nicht – sie beantwortet nur Fragen zu seinem Inhalt.",
    "kt.ph": "Was soll die KI tun?",
    "kt.phPdf": "Was möchtest du wissen?",
    "kt.keys": "⌘/Strg + Enter führt aus",
    "kt.go": "Ausführen",
    "kt.busy": "Die KI arbeitet …",
    "kt.textHead": "Seitentext ändern",
    "kt.legend": "Rot: fällt weg · Grün: kommt dazu",
    "kt.fieldsHead": "Werte in Ordnung! ändern",
    "kt.field": "Feld",
    "kt.before": "Vorher",
    "kt.after": "Nachher",
    "kt.take": "Übernehmen",
    "kt.undoHint": "Ordnung! merkt sich keine früheren Werte. Wissen! hebt sie auf: Nach dem Übernehmen kannst du die Änderung mit „Rückgängig“ zurücknehmen.",
    "kt.missing": "Nicht gelesen (Ordnung! nicht erreichbar oder Mappe unbekannt): {names}",
    "kt.nothing": "Die KI schlägt keine Änderung vor.",
    "kt.cost": "{model}, {cost}",
    "kt.apply": "Übernehmen",
    "kt.noneChosen": "Nichts ausgewählt.",
    "kt.savedText": "Seite gespeichert (die vorige Fassung steht in den Versionen).",
    "kt.savedField": "Ein Wert in Ordnung! geändert.",
    "kt.savedFields": "{n} Werte in Ordnung! geändert.",
    "err.Ordnung! is not set up": "Ordnung! ist noch nicht verbunden (Einstellungen → Verbindungen).",
    "err.only a signed-in person can read from Ordnung!": "Nur angemeldete Personen sehen Aufstellungen aus Ordnung!.",
    "err.Ordnung! refused the key": "Ordnung! lehnt den Schlüssel ab – ist er noch gültig?",
    "err.no such Mappe in Ordnung! (or not visible to you)": "Diese Mappe gibt es in Ordnung! nicht – oder du darfst sie dort nicht sehen.",
    "err.Ordnung! cannot be reached": "Ordnung! ist gerade nicht erreichbar.",
    "fr.title": "Fristen & Verträge",
    "fr.short": "Fristen",
    "fr.open": "Fristen & Verträge",
    "fr.page": "Hier siehst du, wann etwas zu tun ist – kündigen, zahlen, eine Garantie nutzen – und welche Verträge und Versicherungen es gibt, mit dem, was sie im Jahr kosten. Die Angaben stehen an den Dokumenten in Ordnung!; hier werden sie zusammengestellt. Du siehst nur, was du in Ordnung! lesen darfst.",
    "fr.help": "So funktioniert das",
    "fr.help.1": "Ein Vertrag wird an einem Dokument erfasst – am besten am Versicherungsschein oder an der letzten Beitragsrechnung. Unter „Versicherungen“, „Kommunikation“ und „Energie & Wasser“ steht bei jedem passenden Ordner ohne Angaben der Knopf „Erfassen …“, bei einem erfassten Vertrag „Ändern …“.",
    "fr.help.2": "Im Fenster wählst du zuerst das Dokument. Dann trägst du die Werte selbst ein oder holst dir einen Vorschlag der KI. Prüfe ihn und klicke „Übernehmen“ – vorher wird nichts gespeichert.",
    "fr.help.3": "Aus Ablaufdatum, automatischer Verlängerung und Kündigungsfrist wird der letzte Tag zum Kündigen berechnet. Er steht unter „Fristen“, sobald er im gewählten Zeitraum liegt – mit „Alle“ siehst du auch, was erst in Jahren ansteht.",
    "fr.help.4": "Rechnungen mit Zahlungsziel stehen dort, bis das Dokument in Ordnung! den Tag „Bezahlt“ trägt; Kaufbelege mit Garantie, bis die Garantie abgelaufen ist.",
    "fr.help.5": "Steckt in einem Ordner kein Vertrag, der hier stehen soll (zum Beispiel nur Krankmeldungen, oder eine Pflichtversicherung ohne Kündigung), nimm ihn mit „Kein Vertrag – Ordner ausblenden“ aus der Liste. Ganz unten lässt er sich wieder einblenden.",
    "fr.help.6": "Erinnerungen kommen als Mitteilung aufs Handy (ntfy): 30 und 7 Tage vor dem letzten Tag zum Kündigen, 30 Tage vor einem Vertrags- oder Garantieende, 3 Tage vor einer Zahlung.",
    "fr.help.7": "Haushalte fassen Bereiche zusammen, deren Verträge zusammengehören – etwa ein Paar mit seinem gemeinsamen Bereich. Einstellen kann das, wer in Ordnung! Administrator ist (Knopf „Haushalte …“).",
    "fr.tab.fristen": "Fristen",
    "fr.tab.vers": "Versicherungen",
    "fr.tab.vertr": "Alle Verträge",
    "fr.tab.komm": "Kommunikation",
    "fr.tab.energie": "Energie & Wasser",
    "fr.intro.komm": "Telefon, Internet, Mobilfunk und Fernsehen mit Preis, Laufzeit und Kündigungstermin, je Haushalt mit der Summe pro Jahr. Darunter passende Ordner, für die noch nichts erfasst ist.",
    "fr.intro.energie": "Strom, Gas, Wasser und Wärme mit Abschlag, Laufzeit und Kündigungstermin, je Haushalt mit der Summe pro Jahr. Darunter passende Ordner, für die noch nichts erfasst ist.",
    "fr.noKomm": "Noch kein Telefon- oder Internetvertrag erfasst.",
    "fr.noEnergie": "Noch kein Vertrag für Strom, Gas oder Wasser erfasst.",
    "fr.gapsKomm": "{n} Ordner zu Telefon und Internet ohne Angaben:",
    "fr.gapsEnergie": "{n} Ordner zu Strom, Gas und Wasser ohne Angaben:",
    "fr.days": "Zeitraum",
    "fr.d30": "30 Tage",
    "fr.d90": "3 Monate",
    "fr.d180": "6 Monate",
    "fr.d365": "1 Jahr",
    "fr.dall": "Alle",
    "fr.hh": "Haushalte …",
    "fr.hh.intro": "Ein Haushalt fasst Bereiche zusammen, die zusammengehören – Fristen, Verträge und Summen stehen dann gemeinsam. Ein Bereich gehört zu höchstens einem Haushalt; was in keinem steht, bildet eine eigene Gruppe.",
    "fr.hh.add": "+ Haushalt",
    "fr.hh.save": "Haushalte speichern",
    "fr.hh.name": "Name, z. B. Familie Muster",
    "fr.hh.remove": "Haushalt entfernen",
    "fr.hh.saved": "Gespeichert.",
    "fr.loading": "Wird aus Ordnung! geholt …",
    "fr.none": "Nichts zu sehen.",
    "fr.groupNone": "In diesem Zeitraum steht nichts an.",
    "fr.intro.fristen": "Was im gewählten Zeitraum ansteht. Rot ist schon vorbei, orange ist innerhalb einer Woche.",
    "fr.intro.vers": "Die Versicherungen mit Beitrag und Kündigungstermin, je Haushalt mit der Summe pro Jahr. Darunter Versicherungsordner, für die noch nichts erfasst ist.",
    "fr.intro.vertr": "Alle erfassten Verträge – Versicherungen, Strom, Telefon, Abos –, je Haushalt mit der Summe pro Jahr.",
    "fr.inOrdnung": "In Ordnung! öffnen",
    "fr.today": "heute",
    "fr.tomorrow": "morgen",
    "fr.inDays": "in {n} Tagen",
    "fr.overdue": "seit {n} Tagen vorbei",
    "fr.art.kuendigung": "Kündigen bis",
    "fr.art.ende": "Vertrag endet",
    "fr.art.zahlung": "Zahlen bis",
    "fr.art.garantie": "Garantie endet",
    "fr.renews": "Ablauf {date}, sonst Verlängerung",
    "fr.endsOn": "endet am {date}",
    "fr.cancelBy": "kündigen bis {date}",
    "fr.noTerm": "ohne Kündigungstermin",
    "fr.ki": "KI",
    "fr.kiHint": "Von der KI gelesen und noch nicht bestätigt – mit „Ändern …“ prüfen",
    "fr.iv.monatlich": "monatlich",
    "fr.iv.vierteljährlich": "vierteljährlich",
    "fr.iv.halbjährlich": "halbjährlich",
    "fr.iv.jährlich": "jährlich",
    "fr.iv.einmalig": "einmalig",
    "fr.c.sparte": "Was",
    "fr.c.anbieter": "Anbieter",
    "fr.c.beitrag": "Beitrag",
    "fr.c.jahr": "pro Jahr",
    "fr.c.frist": "Kündigung",
    "fr.c.doc": "Dokument",
    "fr.sum": "Summe pro Jahr",
    "fr.withoutAmount": "({n} ohne Beitrag)",
    "fr.noIns": "Noch keine Versicherung erfasst.",
    "fr.noContracts": "Noch kein Vertrag erfasst.",
    "fr.gaps": "{n} Versicherungsordner ohne Angaben:",
    "vt.title": "Vertrag erfassen: {where}",
    "vt.step1": "1. Welches Dokument beschreibt den Vertrag? Am besten der neueste Versicherungsschein oder die letzte Beitragsrechnung. Vorgewählt ist, was am besten passt.",
    "vt.step2": "2. Werte eintragen – selbst oder mit einem Vorschlag der KI. Gespeichert wird erst mit „Übernehmen“. Leere Felder bleiben leer.",
    "vt.ai": "KI-Vorschlag holen",
    "vt.none": "Kein Vertrag – Ordner ausblenden",
    "vt.save": "Übernehmen",
    "vt.cancel": "Abbrechen",
    "vt.open": "Erfassen …",
    "vt.edit": "Ändern …",
    "vt.has": "hat Vertragsdaten",
    "vt.view": "ansehen",
    "vt.noDocs": "In diesem Ordner liegt kein Dokument.",
    "vt.ph.dauer": "z. B. 3 Monate",
    "vt.h.ende": "Bis wann der Vertrag jetzt läuft (Ablauf).",
    "vt.h.verlaengerung_monate": "Um wie viele Monate er sich ohne Kündigung verlängert – meist 12.",
    "vt.h.kuendigungsfrist": "Wie lange vor dem Ablauf gekündigt sein muss.",
    "vt.h.mindestlaufzeit_monate": "Nur wenn es kein Ablaufdatum gibt: Laufzeit ab Beginn.",
    "vt.reading": "Die KI liest das Dokument …",
    "vt.nothing": "Die KI hat in diesem Dokument keinen Vertrag erkannt – bitte ein anderes wählen oder selbst eintragen.",
    "vt.proposed": "Vorschlag eingetragen – bitte prüfen. Gespeichert ist noch nichts.",
    "vt.pick": "Bitte erst ein Dokument wählen.",
    "vt.saved": "Vertrag gespeichert.",
    "vt.noneConfirm": "„{folder}“ enthält keinen Vertrag, der hier stehen soll? Der Ordner verschwindet aus der Liste und lässt sich unten wieder einblenden.",
    "vt.hidden": "{n} Ordner als „kein Vertrag“ ausgeblendet",
    "vt.unhide": "wieder zeigen",
    "ord.remind": "Erinnerungen per ntfy für",
    "ord.remind.hint": "Benutzername, dessen Fristen jeden Morgen geprüft werden – leer heißt: keine Erinnerungen. Gesendet wird an die ntfy-Adresse unter Einstellungen → Sicherheit.",
    "err.document not found": "Das Dokument gibt es in Ordnung! nicht (mehr) – oder du darfst es dort nicht sehen.",
    "err.Ordnung! does not know this person or the key may not do this": "Ordnung! kennt dich unter diesem Benutzernamen nicht, oder du darfst das dort nicht (zum Beispiel nur lesen).",
    "err.Ordnung! knows no such template": "Ordnung! ist zu alt für Fristen – bitte dort aktualisieren.",
    "page.mapError": "Die Karte lässt sich nicht zeichnen – hier ihr Text.",
    "page.toc": "Inhalt",
    "page.anchor": "Link auf diesen Abschnitt kopieren",
    "page.anchorCopied": "Link auf den Abschnitt kopiert",
    "page.fnBack": "Zurück zum Text",
    "ed.lost": "Die Sperre ist an {by} gegangen. Sichere deinen Text, bevor du die Seite verlässt.",
    "ed.upload": "Lädt {name} hoch …",
    "ed.menu": "Mehr",
    "new.page": "Neue Seite",
    "new.title": "Titel",
    "new.area": "Bereich",
    "new.folder": "Ordner",
    "new.folder.ph": "z. B. Haushalt/Küche – leer für den Hauptordner",
    "new.ok": "Anlegen",
    "dm.rename": "Umbenennen …",
    "dm.move": "Verschieben …",
    "dm.trash": "In den Papierkorb",
    "dm.editpage": "Bearbeiten",
    "rn.title": "Umbenennen",
    "rn.ok": "Umbenennen",
    "mv.title": "Verschieben",
    "mv.ok": "Verschieben",
    "tr.q": "„{title}“ in den Papierkorb legen?",
    "tr.hint": "Im Papierkorb bleibt das Dokument {days} Tage und lässt sich so lange zurückholen.",
    "tr.ok": "In den Papierkorb",
    "tr.done": "„{title}“ liegt im Papierkorb.",
    "tr.undo": "Zurückholen",
    "tr.back": "„{title}“ ist wieder da.",
    "rn.done": "Umbenannt in „{title}“.",
    "mv.done": "Verschoben nach {folder}.",
    "rd.loading": "PDF wird geladen …",
    "rd.of": "von {n}",
    "rd.page": "Seite",
    "rd.smaller": "Kleiner",
    "rd.bigger": "Größer",
    "rd.fit": "Breite",
    "rd.done": "Gelesen",
    "rd.at": "Seite {page} von {total}",
    "dd.many": "{n} Dokumente",
    "dd.moved": "{n} Dokumente verschoben nach {folder}.",
    "err.locked": "Wird gerade von {by} bearbeitet.",
    "err.lock required": "Die Bearbeitungssperre fehlt. Bitte „Bearbeiten“ erneut wählen.",
    "err.page changed meanwhile": "Die Seite wurde inzwischen an anderer Stelle geändert. Kopiere deinen Text, lade die Seite neu und füge ihn wieder ein.",
    "err.target exists": "Am Ziel liegt schon eine Datei mit diesem Namen.",
    "err.already in this folder": "Das Dokument liegt schon in diesem Ordner.",
    "err.nothing changed": "Es hat sich nichts geändert.",
    "err.no write access": "Dafür fehlt das Schreibrecht.",
    "err.archive is read-only": "Das Archiv ist nur lesend eingehängt – Ordner mit Dokumenten lassen sich erst nach dem Import umbenennen.",
    "err.invalid folder name": "Ungültiger Ordnername: {name}",
    "err.file too large": "Die Datei ist zu groß (höchstens 50 MB).",
    "err.file not found": "Die Datei wurde nicht gefunden.",
    "ed.rich": "Formatiert",
    "ed.mode": "Ansicht beim Bearbeiten",
    "ed.loading": "Editor wird geladen …",
    "ed.unsafe": "Diese Änderung lässt sich in der formatierten Ansicht nicht verlustfrei speichern. Du bist jetzt im Quelltext – bitte prüfe die Stelle und speichere dort.",
    "ed.loadfail": "Der Editor konnte nicht geladen werden.",
    "tb.bold": "Fett",
    "tb.italic": "Kursiv",
    "tb.strike": "Durchgestrichen",
    "tb.code": "Code im Text",
    "tb.h1": "Überschrift 1",
    "tb.h2": "Überschrift 2",
    "tb.h3": "Überschrift 3",
    "tb.text": "Normaler Absatz",
    "tb.bullets": "Aufzählung",
    "tb.numbers": "Nummerierte Liste",
    "tb.task": "Aufgabe (Kästchen)",
    "tb.indent": "Einrücken",
    "tb.outdent": "Ausrücken",
    "tb.quote": "Zitat",
    "tb.codeblock": "Codeblock",
    "tb.rule": "Trennlinie",
    "tb.link": "Link",
    "tb.image": "Bild oder Datei einfügen",
    "tb.table": "Tabelle einfügen",
    "tb.rowadd": "Zeile darunter",
    "tb.coladd": "Spalte rechts",
    "tb.rowdel": "Zeile löschen",
    "tb.coldel": "Spalte löschen",
    "tb.tabledel": "Tabelle löschen",
    "tb.undo": "Rückgängig",
    "tb.redo": "Wiederholen",
    "link.title": "Link einfügen",
    "link.url": "Adresse",
    "link.ok": "Einfügen",
    "zoom.tip": "Schriftgröße (Doppelklick: zurück auf 100 %)",
    "width.tip": "Lesebreite (Doppelklick: zurück auf 85 %)",
    "trash.title": "Papierkorb",
    "in.title": "Eingang",
    "in.drop": "PDFs hierher ziehen oder hier tippen zum Auswählen",
    "in.dropall": "Loslassen – ab in den Eingang",
    "in.where": "Oder in den Ordner „{folder}“ der Wissen!-Freigabe legen (auch über kDrive). Ein Unterordner mit dem Namen eines Bereichs gibt den Ablageort vor, z. B. „zeitschriften/Holzwerken“. Fotos werden zu PDFs.",
    "in.empty": "Der Eingang ist leer.",
    "in.uploading": "Lade {n} von {total} hoch …",
    "in.uploaded": "{n} Datei(en) im Eingang.",
    "in.file": "Ablegen …",
    "in.file.title": "Ablegen: {name}",
    "in.file.ok": "Ablegen",
    "in.filed": "Abgelegt: {title}",
    "in.open": "Öffnen",
    "in.ai": "KI fragen",
    "in.ai.busy": "KI liest …",
    "in.delete": "Löschen",
    "in.delete.q": "„{name}“ endgültig löschen?",
    "in.delete.hint": "Die Datei ist noch nicht im Archiv. Sie wird aus dem Eingang gelöscht und landet nicht im Papierkorb.",
    "in.deleted": "Gelöscht: {name}",
    "in.dup": "Schon im Archiv: {path}",
    "in.dup.force": "Trotzdem ablegen",
    "in.nowhere": "noch kein Ort",
    "in.sugg.ai": "Vorschlag der KI",
    "in.ai.failed": "KI ohne Antwort – „KI fragen“ versucht es neu",
    "ai.inboxauto.label": "Eingang automatisch vorsortieren",
    "ai.inboxauto.hint": "Fragt die KI von selbst nach Bereich, Ordner und Titel für jede neue Datei im Eingang, außer ein Unterordner gibt den Ort schon vor. Abgelegt wird weiter erst, wenn du es bestätigst.",
    "trash.open": "Papierkorb",
    "trash.empty": "Der Papierkorb ist leer.",
    "trash.note": "Was hier liegt, wird nach {days} Tagen endgültig gelöscht.",
    "trash.note.never": "Der Papierkorb wird nicht automatisch geleert.",
    "trash.col.title": "Titel",
    "trash.col.place": "Lag in",
    "trash.col.deleted": "Gelöscht am",
    "trash.col.left": "Bleibt noch",
    "trash.days": "{n} Tage",
    "trash.day": "1 Tag",
    "trash.today": "wird heute geleert",
    "trash.view": "Ansehen",
    "trash.restore": "Zurückholen",
    "trash.purge": "Endgültig löschen",
    "trash.purge.q": "„{title}“ endgültig löschen?",
    "trash.purge.hint": "Das lässt sich nicht rückgängig machen. Die Datei und ihre Bilder werden von der Platte gelöscht.",
    "trash.purged": "„{title}“ ist endgültig gelöscht.",
    "ln.updated": "{n} Links auf anderen Seiten angepasst.",
    "ln.updated.one": "1 Link auf einer anderen Seite angepasst.",
    "link.edit": "Link ändern",
    "link.hint": "Leer lassen entfernt den Link, der Text bleibt.",
    "link.save": "Übernehmen",
    "pins.drag": "Ziehen ändert die Reihenfolge",
    "ver.menu": "Versionen …",
    "ver.title": "Versionen: {title}",
    "ver.none": "Von dieser Seite gibt es noch keine früheren Fassungen.",
    "ver.diff": "Vergleich mit jetzt",
    "ver.text": "Text dieser Fassung",
    "ver.restore": "Diese Fassung zurückholen",
    "ver.same": "Diese Fassung unterscheidet sich nicht vom jetzigen Stand.",
    "ver.legend": "Rot: stand in dieser Fassung und fehlt jetzt. Grün: ist seitdem dazugekommen.",
    "ver.restore.q": "Die Fassung vom {at} zurückholen? Der jetzige Stand bleibt als Version erhalten.",
    "ver.restored": "Die Fassung vom {at} ist wieder die Seite.",
    "ver.close": "Schließen",
    "ver.before": "Stand vor dem Speichern",
    "pin.on": "An die Startseite pinnen",
    "pin.off": "Von der Startseite lösen",
    "pin.done": "„{title}“ ist angepinnt.",
    "pin.undone": "„{title}“ ist gelöst.",
    "pin.undo": "Rückgängig",
    "err.too many pins": "Mehr als 200 Dokumente lassen sich nicht anpinnen.",
    "err.unknown area": "Bitte einen Bereich wählen.",
    "err.cannot delete": "Die Datei ließ sich nicht löschen (Eingangsordner schreibgeschützt?).",
    "err.title missing": "Bitte einen Titel eingeben.",
    "err.AI is disabled": "KI ist in den Einstellungen nicht eingeschaltet.",
    "st.areas": "Bereiche",
    "st.areas.hint": "Anzeigename je Bereich. Leer lassen = Anzeigename des gleichnamigen Kontos bzw. der Ordnername.",
    "st.archive": "Archivordner",
    "st.path": "Pfad",
    "st.browse": "Durchsuchen",
    "st.ok.rw": "vorhanden · lesbar · beschreibbar",
    "st.ok.ro": "vorhanden · nur lesbar",
    "st.missing": "nicht vorhanden oder nicht lesbar",
    "st.files": "{n} Dateien darin",
    "st.saved": "Gespeichert.",
    "st.choose": "Diesen Ordner wählen",
    "st.up": "eine Ebene höher",
    "st.roots": "Verfügbare Ordner",
    "st.nodirs": "keine Unterordner",
    "err.archive folder not readable": "Der Archivordner ist nicht vorhanden oder nicht lesbar.",
    "err.absolute path required": "Bitte einen vollständigen Pfad angeben (beginnt mit /).",
    "ai.intro": "Wie Wissen! mit künstlicher Intelligenz zusammenarbeitet.",
    "mcp.title": "Zugang für KI-Assistenten (MCP)",
    "mcp.hint": "Über diesen Zugang kann ein KI-Assistent wie Claude in Wissen! suchen, lesen und – mit einem Schlüssel, der schreiben darf – Seiten anlegen und ändern. Rechte, Sperre, Versionen und Papierkorb gelten dabei wie in der Oberfläche.",
    "mcp.on": "MCP-Zugang einschalten",
    "mcp.url": "Adresse",
    "mcp.keys": "Der Assistent meldet sich mit einem API-Schlüssel an. Schlüssel legst du oben unter „API-Schlüssel“ an, nur lesend oder lesend und schreibend.",
    "mcp.keys.link": "Zu den API-Schlüsseln",
    "mcp.saved.on": "Der MCP-Zugang ist eingeschaltet.",
    "mcp.saved.off": "Der MCP-Zugang ist ausgeschaltet.",
    "ai.enabled": "Fragen ans Archiv mit KI beantworten",
    "ask.set.title": "Fragen ans Archiv",
    "ask.set.hint": "Stellst du im Suchfeld eine Frage, sucht Wissen! die passenden Stellen aus deinen Seiten und PDFs heraus und lässt die KI daraus antworten – mit Quellenangabe. An den Anbieter gehen nur die Frage und diese Textstellen, nie das ganze Archiv und nie ein ausgenommener Bereich. Die KI schreibt nichts in dein Archiv.",
    "ask.btn": "KI fragen",
    "ask.btn.tip": "Die Frage aus dem Suchfeld von der KI aus dem Archiv beantworten lassen (Eingabetaste)",
    "ask.title": "Antwort aus dem Archiv",
    "ask.loading": "Suche die passenden Stellen und frage die KI …",
    "ask.none": "Dazu habe ich im Archiv keine passende Stelle gefunden. Versuch es mit anderen Worten oder der normalen Suche.",
    "ask.sources": "Quellen",
    "ask.page": "Seite {n}",
    "ask.close": "Schließen",
    "ask.note": "Antwort von {model} in {seconds} s aus {n} Textstellen. Die KI kann sich irren – die Quellen zeigen, wo es steht.",
    "ai.provider": "Anbieter",
    "ai.openai": "Anderer OpenAI-kompatibler Server",
    "ai.ollama": "Ollama (eigener Server)",
    "ai.baseurl": "Server-Adresse",
    "ai.model": "Modell",
    "ai.key": "API-Schlüssel",
    "ai.clearkey": "Entfernen",
    "ai.limit": "Monatslimit (USD)",
    "ai.exclude": "Nie an die KI senden",
    "ai.test": "Verbindung testen",
    "ai.key.set": "gespeichert ({hint}) – leer lassen = unverändert",
    "ai.key.none": "noch kein Schlüssel hinterlegt",
    "ai.key.local": "bei lokalen Servern meist nicht nötig",
    "ai.price": "{input} $ / {output} $ je 1 Mio. Token (Eingabe / Ausgabe)",
    "ai.price.none": "Preis unbekannt – Verbrauch wird nur in Token gezählt",
    "ai.usage": "{month}: {cost} $ verbraucht, {calls} Anfragen",
    "ai.saved": "Gespeichert.",
    "ai.testing": "Teste …",
    "ai.test.ok": "Antwort von {model} in {seconds} s: „{text}“ ({cost} $)",
    "err.no API key": "Es ist kein API-Schlüssel hinterlegt.",
    "err.API key rejected": "Der API-Schlüssel wurde abgelehnt.",
    "err.monthly limit reached": "Das Monatslimit ist erreicht.",
    "err.no server address": "Es fehlt die Server-Adresse.",
    "err.cannot reach the Anthropic API": "Die Anthropic-API ist nicht erreichbar.",
    "err.unknown model": "Das Modell „{model}“ kennt der Anbieter nicht.",
    "err.not an Anthropic key": "Das ist kein Anthropic-Schlüssel (er beginnt mit sk-ant-). Hat ein Passwortmanager das Feld gefüllt?",
    "ai.other": "Anderes Modell eingeben …",
    "ai.reload": "Liste neu laden",
    "ai.models.loading": "Frage verfügbare Modelle ab …",
    "ai.models.live": "{n} Modelle vom Anbieter abgefragt",
    "ai.models.builtin": "Eingebaute Liste – Abfrage beim Anbieter nicht möglich: {reason}",
    "acc.who": "Angemeldet als {name}",
    "acc.old": "Aktuelles Passwort",
    "acc.new": "Neues Passwort",
    "acc.change": "Passwort ändern",
    "acc.ok": "Passwort geändert.",
    "login.code": "Code aus der App",
    "login.code.hint": "Oder einer deiner Wiederherstellungscodes.",
    "login.need.code": "Bitte den Code aus deiner Authenticator-App eingeben.",
    "login.bad.code": "Der Code stimmt nicht oder wurde schon benutzt.",
    "login.locked": "Zu viele Fehlversuche. Bitte in {s} Sekunden noch einmal versuchen.",
    "login.need.2fa": "Von außen geht die Anmeldung nur mit zweitem Faktor. Richte ihn im Heimnetz unter Einstellungen → Mein Konto ein.",
    "acc.ok.out": "Passwort geändert. {n} andere Geräte wurden abgemeldet.",
    "mfa.title": "Zweiter Faktor",
    "mfa.state.on": "Eingeschaltet. Von außen fragt Wissen! nach dem Code aus der App. Noch {n} Wiederherstellungscodes übrig.",
    "mfa.state.off": "Nicht eingerichtet. Mit einem zweiten Faktor reicht ein gestohlenes Passwort nicht mehr, um von außen hineinzukommen.",
    "mfa.setup": "Einrichten",
    "mfa.scan": "Scanne den Code mit einer Authenticator-App (zum Beispiel Bitwarden, 2FAS, Aegis oder Google Authenticator) und gib dann die sechs Ziffern ein, die sie anzeigt.",
    "mfa.manual": "Oder von Hand eingeben:",
    "mfa.confirm": "Einschalten",
    "mfa.codes.hint": "Deine Wiederherstellungscodes. Mit jedem kommst du einmal hinein, falls das Telefon weg ist. Lege sie jetzt sicher ab, zum Beispiel im Passwortmanager. Wissen! zeigt sie nicht noch einmal.",
    "mfa.copy": "Kopieren",
    "mfa.copied": "Kopiert.",
    "mfa.done": "Ich habe sie gesichert",
    "mfa.renew": "Neue Wiederherstellungscodes",
    "mfa.off": "Zweiten Faktor ausschalten",
    "mfa.code.or": "Code oder Wiederherstellungscode",
    "mfa.off.btn": "Ausschalten",
    "mfa.off.q": "Zweiten Faktor wirklich ausschalten? Von außen reicht dann wieder das Passwort.",
    "mfa.off.ok": "Der zweite Faktor ist aus.",
    "ses.title": "Angemeldete Geräte",
    "ses.others": "Alle anderen abmelden",
    "ses.this": "dieses Gerät",
    "ses.out": "von außen",
    "ses.in": "Heimnetz",
    "ses.mfa": "mit Code",
    "ses.seen": "zuletzt {time}",
    "ses.since": "angemeldet {time}",
    "ses.end": "Abmelden",
    "ses.ended": "{n} Geräte abgemeldet.",
    "usr.mfa": "Zweiter Faktor",
    "usr.mfa.on": "an",
    "usr.mfa.off": "aus",
    "usr.signout": "Auf allen Geräten abmelden",
    "usr.resettotp": "Zweiten Faktor zurücksetzen (wenn das Telefon verloren ist)",
    "set.security": "Sicherheit",
    "setup.intro": "Willkommen! Noch gibt es kein Konto. Lege jetzt den ersten Administrator an – weitere Konten folgen später unter Einstellungen → Benutzer.",
    "setup.name": "Anzeigename",
    "setup.pass2": "Passwort wiederholen",
    "setup.hint": "Mindestens 12 Zeichen. Den zweiten Faktor richtest du danach unter Mein Konto ein.",
    "setup.submit": "Konto anlegen",
    "setup.mismatch": "Die beiden Passwörter sind nicht gleich.",
    "setup.short": "Das Passwort braucht mindestens 12 Zeichen.",
    "setup.badname": "Benutzername: nur Kleinbuchstaben, Ziffern, Punkt, Binde- und Unterstrich.",
    "setup.outside": "Die Ersteinrichtung geht nur aus dem Heimnetz. Öffne Wissen! zu Hause oder über das VPN.",
    "setup.done": "Es gibt schon ein Konto – bitte anmelden.",
    "sys.work": "Hintergrundarbeit",
    "sys.f.ocr": "Texterkennung für Scans",
    "sys.f.ocr.hint": "Liest Text aus gescannten Seiten, damit die Suche sie findet. Aus: nur Dokumente mit eingebettetem Text werden durchsuchbar.",
    "sys.f.lang": "Sprachen",
    "sys.f.pages": "Höchstens Seiten je Dokument",
    "sys.f.rescan": "Neu einlesen alle (Min.)",
    "sys.f.workers": "Dokumente gleichzeitig lesen",
    "sys.f.hint": "Änderungen gelten sofort, ohne Neustart. Schon gelesene Dokumente werden nicht noch einmal gelesen.",
    "sys.f.defaults": "Standardwerte",
    "sys.f.langs": "Installiert: {list}. Mehrere mit + verbinden, z. B. deu+eng.",
    "sys.f.nolangs": "Tesseract ist nicht installiert, Texterkennung ist nicht möglich.",
    "sys.f.cpus": "Der Rechner hat {n} Kerne. Mehr gleichzeitig ist schneller, belastet den Server aber stärker.",
    "sec.nets": "Heimnetz",
    "sec.nets.hint": "Adressbereiche, die als „zu Hause“ gelten (LAN, VPN). Alles andere ist „von außen“. Leer lassen für die Vorgabe.",
    "sec.nets.here": "Deine Adresse gerade: {ip} ({where}).",
    "sec.nets.in": "zählt als Heimnetz",
    "sec.nets.out": "zählt als außen",
    "err.own address": "Deine eigene Adresse {ip} zählte dann nicht mehr als Heimnetz. Nimm ihren Bereich mit auf.",
    "err.not a network": "„{net}“ ist kein Adressbereich (Beispiel: 192.168.1.0/24).",
    "err.range": "Bitte eine Zahl von {low} bis {high}.",
    "err.languages like deu+eng": "Sprachen bitte wie deu+eng angeben.",
    "set.api": "API",
    "api.intro": "Alles, was die Oberfläche kann, geht auch per REST-API unter /api/, für Skripte, Kurzbefehle oder Home Assistant.",
    "api.copy": "Kopieren",
    "api.del": "Löschen",
    "api.copied": "Schlüssel kopiert",
    "api.ref": "Beschreibung aller Endpunkte",
    "api.ref.hint": "Wissen! beschreibt seine API selbst: jeder Endpunkt mit Parametern und Antwort, direkt im Browser ausprobierbar (mit deiner Anmeldung).",
    "api.open": "API-Beschreibung öffnen",
    "api.guide": "Anleitung mit Beispielen",
    "sec.policy": "Anmeldung",
    "sec.ext": "Von außen nur mit zweitem Faktor",
    "sec.ext.hint": "Konten ohne zweiten Faktor können sich dann nur noch im Heimnetz anmelden. Einschalten lässt sich das erst, wenn dein eigenes Konto einen hat.",
    "sec.int": "Zweiten Faktor auch im Heimnetz verlangen",
    "sec.int.hint": "Sonst reicht zu Hause das Passwort. Von außen fragt Wissen! immer nach dem Code, wenn ein Konto einen zweiten Faktor hat.",
    "sec.without": "Noch ohne zweiten Faktor: {names}. Diese Konten kommen dann nur noch im Heimnetz hinein.",
    "sec.ntfy": "Benachrichtigungen per ntfy",
    "sec.url": "Topic-Adresse",
    "sec.token": "Zugangs-Token",
    "sec.token.set": "gespeichert – leer lassen = unverändert",
    "login.or": "oder",
    "login.oidc": "Mit {name} anmelden",
    "login.oidc.unreachable": "{name} antwortet gerade nicht. Melde dich bitte hier mit Benutzer und Passwort an.",
    "login.oidc.noaccount": "Für dich gibt es hier noch kein Konto. Bitte wende dich an den Admin.",
    "login.oidc.denied": "Die Anmeldung bei {name} wurde abgebrochen.",
    "login.oidc.expired": "Die Anmeldung hat zu lange gedauert. Bitte noch einmal versuchen.",
    "login.oidc.failed": "Die Anmeldung über {name} hat nicht geklappt. Bitte noch einmal versuchen.",
    "oidc.title": "Anmeldung über Pocket ID",
    "oidc.intro": "Statt Benutzer und Passwort meldet man sich mit dem Passkey bei Pocket ID (oder einem anderen OpenID-Connect-Anbieter) an. Benutzer und Passwort bleiben immer möglich – so kommt man auch hinein, wenn der Anbieter einmal ausfällt.",
    "oidc.on": "Einschalten",
    "oidc.on.hint": "Die Anmeldeseite zeigt dann einen zweiten Knopf.",
    "oidc.issuer": "Adresse des Anbieters",
    "oidc.client": "Client-ID",
    "oidc.secret": "Client-Secret",
    "oidc.callback": "Rücksprungadresse",
    "oidc.copy": "Kopieren",
    "oidc.copied": "Kopiert.",
    "oidc.callback.hint": "So beim Anbieter eintragen (in Pocket ID: Callback-URL des Clients).",
    "oidc.name": "Text auf dem Knopf",
    "oidc.name.hint": "„Mit … anmelden“.",
    "oidc.create": "Neue Konten anlegen",
    "oidc.create.hint": "Wer sich zum ersten Mal über den Anbieter anmeldet, bekommt ein einfaches Konto ohne Administratorrechte. Ein Konto mit gleichem Benutzernamen wird verknüpft. Aus: nur vorhandene Konten.",
    "oidc.linked": "Verknüpft: {names}",
    "oidc.linked.none": "Noch kein Konto verknüpft – das passiert bei der ersten Anmeldung über den Anbieter.",
    "oidc.test": "Verbindung prüfen",
    "oidc.test.ok": "Der Anbieter antwortet ({issuer}).",
    "err.provider address must start with https://": "Die Adresse des Anbieters muss mit https:// beginnen.",
    "err.provider address, client ID and secret are needed first": "Zum Einschalten braucht es Adresse, Client-ID und Secret.",
    "err.provider unreachable": "Der Anbieter antwortet nicht.",
    "err.provider refused": "Der Anbieter hat die Anfrage abgelehnt.",
    "err.issuer mismatch": "Unter dieser Adresse antwortet kein passender Anbieter.",
    "err.no provider address": "Bitte zuerst die Adresse des Anbieters eintragen.",
    "usr.oidc": "Pocket ID",
    "sec.when": "Melden bei",
    "sec.n.ext": "jeder Anmeldung von außen",
    "sec.n.lock": "gesperrtem Konto nach Fehlversuchen",
    "sec.n.2fa": "Änderungen am zweiten Faktor und benutzten Wiederherstellungscodes",
    "sec.test": "Testnachricht",
    "sec.test.ok": "Testnachricht verschickt.",
    "sec.saved": "Gespeichert.",
    "sec.where.in": "Du bist gerade im Heimnetz angemeldet.",
    "sec.where.out": "Du bist gerade von außen angemeldet.",
    "err.invalid code": "Der Code stimmt nicht.",
    "err.second factor already on": "Der zweite Faktor ist schon eingeschaltet.",
    "err.no second factor being set up": "Bitte die Einrichtung neu beginnen.",
    "err.set up your own second factor first": "Richte zuerst für dein eigenes Konto den zweiten Faktor ein, sonst sperrst du dich von außen aus.",
    "err.ntfy address must start with http:// or https://": "Die ntfy-Adresse muss mit http:// oder https:// beginnen.",
    "err.cross-site request refused": "Anfrage von einer fremden Seite abgelehnt.",
    "err.only for personal accounts": "Das geht nur mit einem persönlichen Konto.",
    "err.not configured": "Erst eine Topic-Adresse eintragen und speichern.",
    "usr.new": "Neuer Benutzer",
    "usr.edit": "Benutzer {name} bearbeiten",
    "usr.name": "Benutzer",
    "usr.display": "Anzeigename",
    "usr.pass": "Passwort",
    "usr.pass.keep": "leer lassen = unverändert",
    "usr.role": "Rolle",
    "usr.areas": "Bereiche",
    "usr.admin": "Administrator (sieht alle Bereiche, darf Einstellungen ändern)",
    "usr.adminrole": "Admin",
    "usr.userrole": "Benutzer",
    "usr.all": "alle",
    "usr.none": "keine",
    "usr.delete.q": "Benutzer {name} wirklich löschen?",
    "perm.none": "kein Zugriff",
    "perm.read": "lesen",
    "perm.write": "lesen + schreiben",
    "btn.cancel": "Abbrechen",
    "btn.save": "Speichern",
    "btn.edit": "Bearbeiten",
    "btn.delete": "Löschen",
    "sys.version": "Version",
    "sys.docs": "Dokumente",
    "sys.scan": "Zuletzt eingelesen",
    "sys.texts": "Texte erkannt",
    "sys.ocr": "Seiten per Texterkennung",
    "sys.ocrstate": "Texterkennung (OCR)",
    "sys.on": "aktiv",
    "sys.off": "nicht verfügbar",
    "sys.err.title": "Dokumente ohne lesbaren Text",
    "sys.err.hint": "Diese Dokumente lassen sich öffnen, nur ihr Text fehlt in der Volltextsuche. Über Titel und Ordner findest du sie trotzdem.",
    "sys.err.password": "mit Passwort geschützt – den Text kann Wissen! nicht lesen",
    "sys.err.missing": "Datei fehlte beim Lesen – wird neu versucht",
    "sys.err.damaged": "Datei beschädigt oder kein gültiges PDF",
    "sys.err.other": "Unbekannter Fehler",
    "sys.err.retry": "Erneut lesen",
    "sys.err.retried": "{n} Dokument(e) werden neu gelesen.",
    "sys.errors": "Fehler beim Lesen",
    "sys.mode": "Archiv",
    "sys.readonly": "nur lesend",
    "sys.writable": "beschreibbar",
    "sys.rescan": "Ordner jetzt neu einlesen",
    "sys.rescan.ok": "Einlesen gestartet.",
    "err.user exists": "Diesen Benutzer gibt es schon.",
    "err.invalid user name": "Nur Kleinbuchstaben, Ziffern, . _ - erlaubt.",
    "err.last administrator": "Der letzte Administrator kann nicht entfernt werden.",
    "err.wrong password": "Aktuelles Passwort stimmt nicht.",
    "err.cannot delete yourself": "Du kannst dich nicht selbst löschen.",
    "err.cannot remove your own admin role": "Die eigene Admin-Rolle kann man nicht abgeben.",
    "err.password too short (min. 12)": "Das Passwort braucht mindestens 12 Zeichen.",
  },
  en: {
    "api.keys": "API keys",
    "api.keys.hint": "Give every program its own key, so one can be revoked on its own. “Read and write” opens everything like an administrator, “Read only” shows all areas but changes nothing.",
    "api.col.name": "Name",
    "api.col.right": "Right",
    "api.col.made": "Created",
    "api.col.last": "Last used",
    "api.none2": "No key yet. The API then only works with a signed-in browser.",
    "api.name.ph": "Name, e.g. Claude or Home Assistant",
    "api.right.write": "Read and write",
    "api.right.read": "Read only",
    "api.add": "Create key",
    "api.fresh": "This is the new key. Copy it now – it is shown only once.",
    "api.never": "never",
    "api.renew": "Renew",
    "api.renew.q": "Create a new key for “{name}”? The current one stops working at once.",
    "api.del.q2": "Delete the key “{name}”? Programs using it can no longer get in.",
    "api.saved": "“{name}” saved.",
    "err.a key with this name exists": "There is already a key with this name.",
    "err.name must have 1 to 60 characters": "The name needs 1 to 60 characters.",
    "kind.all": "Pages and PDFs",
    "kind.pages": "Pages only",
    "kind.pdfs": "PDFs only",
    "kind.page": "Page",
    "kind.pdf": "PDF",
    "page.source": "Markdown",
    "login.user": "User",
    "login.pass": "Password",
    "login.submit": "Sign in",
    "login.error": "Sign-in failed.",
    "app.logout": "Sign out",
    "search.placeholder": "Search …",
    "list.recursive": "include subfolders",
    "list.empty": "No documents.",
    "list.more": "Load more",
    "shelf.list": "List",
    "shelf.shelf": "Shelf",
    "shelf.switch": "Show this folder as a list or as a shelf of covers",
    "shelf.sort": "Order on the shelf",
    "shelf.sort.titleasc": "Title A–Z",
    "shelf.sort.titledesc": "Title Z–A",
    "shelf.sort.datedesc": "Newest first",
    "shelf.sort.dateasc": "Oldest first",
    "col.date": "Date",
    "col.title": "Title",
    "col.area": "Area",
    "sort.by": "Sort by {col}",
    "home.tip": "To the start page",
    "sort.best": "Best matches first",
    "sort.best.tip": "Order search results by match instead of date – hits in the title come first",
    "pv.open": "Open",
    "pv.download": "Download",
    "pv.none": "No preview for this file type.",
    "pv.bottom": "Show reading pane below",
    "pv.right": "Show reading pane on the right",
    "pv.lay.bottom": "Below",
    "pv.lay.right": "Right",
    "pv.gofolder": "Show in the folder tree",
    "st.trash": "Trash",
    "st.trash.days": "Delete for good after",
    "st.trash.unit": "days",
    "st.trash.hint": "Deleted documents go to the trash (.papierkorb in the archive). After this period Wissen! deletes them for good, once a day. 0 means never.",
    "acc.lang": "Language",
    "acc.lang.hint": "For this account, on all devices.",
    "set.general": "General",
    "set.connections": "Connections",
    "set.about": "About",
    "gen.theme": "Colour scheme",
    "gen.theme.system": "Auto (like the system)",
    "gen.theme.light": "Light",
    "gen.theme.dark": "Dark",
    "gen.theme.hint": "For this browser. The button in the top bar switches it too.",
    "acc.pw": "Password",
    "acc.new.hint": "At least twelve characters. Other devices are signed out afterwards.",
    "st.archive.q": "Switch the archive folder to {path}? Wissen! then reads that folder.",
    "usr.resettotp.label": "Reset second factor",
    "usr.resettotp.hint": "When the phone is lost. The account sets it up again afterwards.",
    "ai.mcp.moved": "Access for AI assistants (MCP) is under",
    "sec.nets.label": "Address ranges",
    "about.license": "Licence",
    "about.license.hint": "Free software: you may use, change and pass on Wissen!. Whoever runs a changed version for others must publish its source code.",
    "about.links": "More",
    "about.manual": "Manual",
    "about.source": "Source code",
    "tree.all": "All folders",
    "tree.root": "Main folder",
    "tree.expand": "Expand all",
    "tree.collapse": "Collapse all",
    "tree.newfolder": "New folder",
    "fm.menu": "Folder menu",
    "fm.new": "New folder",
    "fm.sub": "New subfolder",
    "fm.page": "New page here",
    "fm.rename": "Rename",
    "fm.move": "Move",
    "fm.delete": "Delete",
    "fm.name": "Name",
    "fm.name.ph": "e.g. Kitchen – with / several levels at once",
    "fm.in": "Created in: {where}",
    "fm.to": "New place",
    "fm.toarea": "Target area",
    "fm.to.ph": "e.g. Household/Kitchen",
    "fm.move.text": "The folder moves with everything in it. Links to its pages are corrected.",
    "fm.ok.new": "Create",
    "fm.ok.rename": "Rename",
    "fm.ok.move": "Move",
    "fm.ok.delete": "Delete",
    "fm.del.title": "Delete folder",
    "fm.del.text": "“{folder}” is empty and will be removed (with its empty subfolders).",
    "fm.del.full": "There are still documents in “{folder}”. Only empty folders can be deleted.",
    "fm.made": "Folder “{folder}” created.",
    "fm.moved": "Folder “{folder}”: {n} documents moved.",
    "fm.moved.one": "Folder “{folder}”: 1 document moved.",
    "fm.moved.none": "Folder “{folder}” moved.",
    "fm.deleted": "Folder “{folder}” deleted.",
    "err.folder exists": "This folder exists there already.",
    "err.folder not found": "The folder no longer exists.",
    "err.folder not empty": "There are still documents in the folder.",
    "err.folder name missing": "Please enter a name for the folder.",
    "err.a folder cannot go into itself": "A folder cannot be moved into itself.",
    "list.search": "Search",
    "tags.title": "Tags",
    "tags.ph": "Tag …",
    "tags.new": "+ tag",
    "tags.add": "Add tag",
    "tags.remove": "Remove tag",
    "tags.clearsel": "Clear selection",
    "tags.selall": "Select all",
    "tags.sel": "{n} selected",
    "tags.filter": "Tag",
    "tags.done": "{n} document(s) changed.",
    "tags.del": "Remove tag",
    "status.docs": "{n} documents",
    "status.scan": "scanned {t}",
    "status.scanning": "scanning …",
    "count.of": "{n} of {total}",
    "area.none": "(none)",
    "status.texts": "Texts {done}/{total}",
    "upd.btn": "New version {v}",
    "upd.title": "New version {v}",
    "upd.intro": "Installed: version {cur}. Your documents and settings are kept during the update – they live in your folders and the data folder, not in the container.",
    "upd.how": "How to update",
    "upd.notes": "What’s new",
    "upd.release": "All changes ↗",
    "upd.close": "Close",
    "upd.unraid": "Docker tab, click “update ready” on the container and choose “Apply update”.",
    "upd.syno": "Container Manager → Image → “Update available” on the Wissen! image → Update.",
    "upd.compose": "in the folder with the compose.yml",
    "upd.card": "New versions",
    "upd.f.on": "Look for new versions once a day",
    "upd.f.hint": "Wissen! asks version.worldgate.de. Only the app name, the installed version and the kind of installation (e.g. Docker) are sent – no identifier, no documents, no names. Only daily totals are counted there. Switch it off for good with VERSIONSPRUEFUNG=0.",
    "upd.f.locked": "Switched off by VERSIONSPRUEFUNG=0.",
    "upd.check": "Check now",
    "upd.checked": "Checked.",
    "upd.state.new": "Version {v} is available (installed: {cur}).",
    "upd.state.ok": "Up to date: version {cur} (last checked {d}).",
    "upd.state.never": "Installed: version {cur}. Not checked yet.",
    "upd.state.err": "The last check on {d} failed (no internet?). Wissen! tries again tomorrow.",
    "upd.state.off": "Installed: version {cur}. The check is off.",
    "set.title": "Settings",
    "set.account": "My account",
    "set.users": "Users",
    "set.system": "System",
    "set.ai": "AI",
    "set.back": "← Back to the archive",
    "set.storage": "Storage",
    "st.intro": "Where the archive lives, how long the trash keeps things and what the areas are called. The archive folder is picked from the folders available to the container.",
    "st.area.new": "New area",
    "st.area.name.ph": "Short name, e.g. house",
    "st.area.label.ph": "Display name, e.g. House Sample Road",
    "st.area.add": "Create area",
    "st.area.hint2": "An area is a top folder in the archive and does not have to belong to an account. Who may see or fill it is set afterwards under Users.",
    "st.area.added": "Area “{name}” created. Grant rights under Settings → Users.",
    "st.area.del": "Remove empty area",
    "st.area.del.q": "Remove the empty area “{name}”?",
    "err.invalid area name": "Short name: lowercase letters, digits, dot, hyphen or underscore.",
    "err.area exists": "This area already exists.",
    "err.area contains documents": "This area holds documents and cannot be removed.",
    "dm.menu": "Document menu",
    "dm.open": "Open",
    "dm.download": "Download",
    "dm.folder": "Show in the folder tree",
    "toc.btn": "Contents",
    "toc.title": "Contents",
    "toc.none": "This issue has no table of contents yet.",
    "toc.make": "Make with AI",
    "toc.redo": "Make again",
    "toc.busy": "The AI leafs through “{title}” …",
    "toc.all": "Make contents",
    "toc.all.tip": "Tables of contents for every issue on this shelf that has none yet (AI)",
    "toc.all.none": "Every issue here has a table of contents already.",
    "toc.all.q": "Make a table of contents for {n} issues? That costs about {cost} and takes around half a minute per issue.",
    "toc.all.busy": "Contents {n} of {total}: {title} …",
    "toc.all.done": "{n} tables of contents made.",
    "toc.all.stopped": "Stopped after {n} issues:",
    "mt.menu": "Maintenance to Vikunja",
    "mt.title": "Maintenance: {title}",
    "mt.busy": "The AI picks out the maintenance work …",
    "mt.none": "The AI found no recurring maintenance in this document.",
    "mt.intro": "Tick what you want in Vikunja. Interval and first date can be changed; without an interval it becomes a one-off task.",
    "mt.every": "every",
    "mt.first": "first on",
    "mt.u.d": "days",
    "mt.u.w": "weeks",
    "mt.u.m": "months",
    "mt.u.y": "years",
    "mt.create": "Create in Vikunja",
    "mt.done": "{n} task(s) created in Vikunja.",
    "mt.open": "Open in Vikunja",
    "vk.title": "Tasks in Vikunja",
    "vk.url": "Address",
    "vk.token": "API token",
    "vk.project": "Project for the tasks",
    "vk.save": "Save and check",
    "vk.token.set": "A token is stored. Leave empty to keep it.",
    "vk.token.none": "No token stored yet.",
    "vk.project.pick": "– choose a project –",
    "vk.ok": "Connected. Maintenance goes to the chosen project.",
    "vk.pick": "Connected – now choose the project.",
    "vk.hint": "Maintenance from manuals and cheat sheets becomes recurring tasks in Vikunja (menu ⋯ → “Maintenance to Vikunja”). Create the token in Vikunja under Settings → API tokens, allowed to create tasks and read projects.",
    "cs.menu": "Cheat sheet (AI)",
    "cs.busy": "The AI reads “{title}” and writes a cheat sheet – this takes about half a minute …",
    "qr.title": "QR sticker",
    "qr.label": "Caption",
    "qr.page": "Open at page (empty = where you left off)",
    "qr.size": "Size",
    "qr.small": "Small (25 mm)",
    "qr.medium": "Medium (40 mm)",
    "qr.large": "Large (60 mm)",
    "qr.copy": "Copy link",
    "qr.copied": "Link copied.",
    "qr.print": "Print",
    "qr.popup": "The print window was blocked – please allow pop-ups for Wissen!.",
    "start.pinned": "Pinned",
    "start.recent": "Last changed",
    "start.all": "All documents →",
    "start.nopins": "Nothing pinned yet. Use the star on a document or the ⋯ menu in the list to pin it here.",
    "start.norecent": "No documents yet.",
    "start.changed": "changed {d}",
    "sh.claim": "What would you like to know?",
    "sh.ph.search": "Search …",
    "sh.ph.ask": "Search or ask a question …",
    "sh.go": "Go",
    "sh.morning": "Good morning, {name}.",
    "sh.day": "Hello, {name}.",
    "sh.evening": "Good evening, {name}.",
    "sh.hello": "Hello.",
    "sh.docs": "documents",
    "sh.inbox": "in the inbox",
    "sh.pins": "pinned",
    "start.areas": "Areas",
    "start.area.n": "{n} documents",
    "ed.edit": "Edit",
    "ed.save": "Save",
    "ed.done": "Done",
    "ed.cancel": "Cancel",
    "ed.preview": "Preview",
    "ed.src": "Source",
    "ed.dirty": "Unsaved changes",
    "ed.saved": "Saved",
    "ed.saving": "Saving …",
    "ed.discard": "Discard the unsaved changes?",
    "live.changed": "This page has been changed elsewhere in the meantime.",
    "live.gone": "This page has been moved or deleted elsewhere in the meantime.",
    "page.chartError": "The diagram cannot be drawn – here is its text.",
    "page.chartZoom": "Tap: full size, or fitted to the width again",
    "ord.title": "Aufstellungen from Ordnung!",
    "ord.hint": "A code block ```ordnung with the line \"mappe: name\" shows the Aufstellung of a Mappe from Ordnung! – live, with the rights of the person reading the page (same user name in both apps). Create the key in Ordnung! under Settings → Connections with the right \"Other app\". It stays on this server.",
    "ord.url": "Address",
    "ord.link": "Address for links (if different)",
    "ord.token": "Key",
    "ord.ok": "Connected – you see {n} Mappen there.",
    "ord.noMappe": "The Ordnung! block names no Mappe (line \"mappe: …\").",
    "ord.loading": "Fetching \"{name}\" from Ordnung! …",
    "ord.failed": "\"{name}\" cannot be fetched from Ordnung!:",
    "ord.empty": "This Mappe holds nothing (or nothing you may see).",
    "ord.date": "Date",
    "ord.doc": "Document",
    "ord.sum": "Total",
    "ord.sumOf": "Total ({n} of {m} with an amount)",
    "ord.caption": "Mappe \"{name}\" from {src} · {n} documents · as of {when}",
    "ord.caption1": "Mappe \"{name}\" from {src} · 1 document · as of {when}",
    "ord.with": "only with \"{tag}\"",
    "ord.without": "only without \"{tag}\"",
    "ord.editHint": "click a value to change it",
    "ord.editTip": "Click, type the new value, Enter stores it in Ordnung!, Esc cancels",
    "ord.saved": "{field} of “{doc}” is now {value} – stored in Ordnung!.",
    "ord.emptyValue": "empty",
    "ord.undo": "Undo",
    "ord.undone": "Taken back – Ordnung! holds the value from before again.",
    "ord.undoneN": "Taken back – Ordnung! holds the {n} values from before again.",
    "ord.undoneSome": "Taken back: {n} of {all}. The others were changed elsewhere meanwhile and stay as they are.",
    "err.nothing to take back": "There is no change to take back.",
    "err.page too long for the AI": "The page is too long for the AI.",
    "err.page changed meanwhile": "The page was changed meanwhile – please run the task again.",
    "kt.btn": "AI",
    "kt.tip": "Tell the AI what to do with this page",
    "kt.tipPdf": "Ask the AI about this document",
    "kt.title": "Task for the AI: {title}",
    "kt.titlePdf": "Ask the AI: {title}",
    "kt.intro": "Say in your own words what the AI should do – “check the spelling”, “summarise”, or “set the amount of the March invoice to 120 €”. The AI makes a proposal; nothing is stored until you accept it.",
    "kt.introRead": "You may only read this page: the AI answers questions about it but changes nothing.",
    "kt.introPdf": "The AI does not change a PDF – it only answers questions about its content.",
    "kt.ph": "What should the AI do?",
    "kt.phPdf": "What would you like to know?",
    "kt.keys": "⌘/Ctrl + Enter runs it",
    "kt.go": "Run",
    "kt.busy": "The AI is working …",
    "kt.textHead": "Change the page text",
    "kt.legend": "Red: goes · Green: comes",
    "kt.fieldsHead": "Change values in Ordnung!",
    "kt.field": "Field",
    "kt.before": "Before",
    "kt.after": "After",
    "kt.take": "Accept",
    "kt.undoHint": "Ordnung! keeps no earlier values. Wissen! keeps them: after accepting, “Undo” takes the change back.",
    "kt.missing": "Not read (Ordnung! unreachable or Mappe unknown): {names}",
    "kt.nothing": "The AI proposes no change.",
    "kt.cost": "{model}, {cost}",
    "kt.apply": "Accept",
    "kt.noneChosen": "Nothing chosen.",
    "kt.savedText": "Page saved (the version before is kept in the versions).",
    "kt.savedField": "One value changed in Ordnung!.",
    "kt.savedFields": "{n} values changed in Ordnung!.",
    "fr.title": "Deadlines & contracts",
    "fr.short": "Deadlines",
    "fr.open": "Deadlines & contracts",
    "fr.page": "When something needs doing – cancelling, paying, using a warranty – and which contracts and insurances there are, with what they cost a year. The details are kept at the documents in Ordnung!; this page puts them together. You only see what you may read in Ordnung!.",
    "fr.help": "How it works",
    "fr.help.1": "A contract is recorded at one document – best the policy or the latest premium notice. Under “Insurances”, “Communication” and “Energy & water” every matching folder without details has the button “Record …”, a recorded contract has “Change …”.",
    "fr.help.2": "In the window, first choose the document. Then type the values yourself or get a proposal from the AI. Check it and click “Apply” – nothing is stored before.",
    "fr.help.3": "From the expiry date, the automatic renewal and the notice period the last day to cancel is worked out. It shows under “Deadlines” once it lies in the chosen period – with “All” you also see what is years away.",
    "fr.help.4": "Bills with a due date show until the document carries the tag “Bezahlt” in Ordnung!; receipts with a warranty until the warranty has run out.",
    "fr.help.5": "If a folder holds no contract to list (only sick notes, say, or a compulsory insurance you cannot cancel), take it off the list with “No contract – hide folder”. It can be shown again at the very bottom.",
    "fr.help.6": "Reminders arrive as a phone notification (ntfy): 30 and 7 days before the last day to cancel, 30 days before a contract or warranty ends, 3 days before a payment.",
    "fr.help.7": "Households put together areas whose contracts belong together – a couple with their shared area, say. Whoever is an administrator in Ordnung! sets them (button “Households …”).",
    "fr.tab.fristen": "Deadlines",
    "fr.tab.vers": "Insurances",
    "fr.tab.vertr": "All contracts",
    "fr.tab.komm": "Communication",
    "fr.tab.energie": "Energy & water",
    "fr.intro.komm": "Phone, internet, mobile and TV with price, term and cancellation date, per household with the yearly total. Below, matching folders with nothing recorded yet.",
    "fr.intro.energie": "Power, gas, water and heat with instalment, term and cancellation date, per household with the yearly total. Below, matching folders with nothing recorded yet.",
    "fr.noKomm": "No phone or internet contract recorded yet.",
    "fr.noEnergie": "No contract for power, gas or water recorded yet.",
    "fr.gapsKomm": "{n} phone and internet folders without details:",
    "fr.gapsEnergie": "{n} power, gas and water folders without details:",
    "fr.days": "Period",
    "fr.d30": "30 days",
    "fr.d90": "3 months",
    "fr.d180": "6 months",
    "fr.d365": "1 year",
    "fr.dall": "All",
    "fr.hh": "Households …",
    "fr.hh.intro": "A household puts together areas that belong together – deadlines, contracts and totals then show together. An area belongs to one household at most; what is in none forms a group of its own.",
    "fr.hh.add": "+ Household",
    "fr.hh.save": "Save households",
    "fr.hh.name": "Name, e.g. Smith family",
    "fr.hh.remove": "Remove household",
    "fr.hh.saved": "Saved.",
    "fr.loading": "Fetching from Ordnung! …",
    "fr.none": "Nothing to show.",
    "fr.groupNone": "Nothing due in this period.",
    "fr.intro.fristen": "What is due in the chosen period. Red is past, orange is within a week.",
    "fr.intro.vers": "The insurances with premium and cancellation date, per household with the yearly total. Below, insurance folders with nothing recorded yet.",
    "fr.intro.vertr": "All recorded contracts – insurances, power, phone, subscriptions –, per household with the yearly total.",
    "fr.inOrdnung": "Open in Ordnung!",
    "fr.today": "today",
    "fr.tomorrow": "tomorrow",
    "fr.inDays": "in {n} days",
    "fr.overdue": "{n} days ago",
    "fr.art.kuendigung": "Cancel by",
    "fr.art.ende": "Contract ends",
    "fr.art.zahlung": "Pay by",
    "fr.art.garantie": "Warranty ends",
    "fr.renews": "expires {date}, otherwise renews",
    "fr.endsOn": "ends on {date}",
    "fr.cancelBy": "cancel by {date}",
    "fr.noTerm": "no cancellation date",
    "fr.ki": "AI",
    "fr.kiHint": "Read by the AI and not confirmed yet – check with “Change …”",
    "fr.iv.monatlich": "monthly",
    "fr.iv.vierteljährlich": "quarterly",
    "fr.iv.halbjährlich": "half-yearly",
    "fr.iv.jährlich": "yearly",
    "fr.iv.einmalig": "once",
    "fr.c.sparte": "What",
    "fr.c.anbieter": "Provider",
    "fr.c.beitrag": "Premium",
    "fr.c.jahr": "per year",
    "fr.c.frist": "Cancellation",
    "fr.c.doc": "Document",
    "fr.sum": "Total per year",
    "fr.withoutAmount": "({n} without premium)",
    "fr.noIns": "No insurance recorded yet.",
    "fr.noContracts": "No contract recorded yet.",
    "fr.gaps": "{n} insurance folders without details:",
    "vt.title": "Record a contract: {where}",
    "vt.step1": "1. Which document describes the contract? Best the latest policy or premium notice. The best match is chosen already.",
    "vt.step2": "2. Enter the values – yourself or with a proposal from the AI. Nothing is stored before “Apply”. Empty fields stay empty.",
    "vt.ai": "Get AI proposal",
    "vt.none": "No contract – hide folder",
    "vt.save": "Apply",
    "vt.cancel": "Cancel",
    "vt.open": "Record …",
    "vt.edit": "Change …",
    "vt.has": "has contract details",
    "vt.view": "view",
    "vt.noDocs": "This folder holds no document.",
    "vt.ph.dauer": "e.g. 3 Monate",
    "vt.h.ende": "Until when the contract runs now (expiry).",
    "vt.h.verlaengerung_monate": "By how many months it renews unless cancelled – mostly 12.",
    "vt.h.kuendigungsfrist": "How long before expiry it must be cancelled.",
    "vt.h.mindestlaufzeit_monate": "Only without an expiry date: the term from the start.",
    "vt.reading": "The AI is reading the document …",
    "vt.nothing": "The AI found no contract in this document – choose another one or type the values.",
    "vt.proposed": "Proposal filled in – please check it. Nothing is stored yet.",
    "vt.pick": "Please choose a document first.",
    "vt.saved": "Contract stored.",
    "vt.noneConfirm": "“{folder}” holds no contract to list here? The folder leaves the list and can be shown again below.",
    "vt.hidden": "{n} folders hidden as “no contract”",
    "vt.unhide": "show again",
    "ord.remind": "Reminders by ntfy for",
    "ord.remind.hint": "User name whose deadlines are checked every morning – empty means no reminders. They go to the ntfy address under Settings → Security.",
    "err.document not found": "Ordnung! has no such document (any more) – or you may not see it there.",
    "err.Ordnung! does not know this person or the key may not do this": "Ordnung! does not know you under this user name, or you may not do this there (read only, say).",
    "err.Ordnung! knows no such template": "Ordnung! is too old for deadlines – please update it.",
    "err.Ordnung! is not set up": "Ordnung! is not connected yet (Settings → Connections).",
    "err.Ordnung! cannot be reached": "Ordnung! cannot be reached right now.",
    "err.Ordnung! refused the key": "Ordnung! refuses the key – is it still valid?",
    "page.mapError": "The map cannot be drawn – here is its text.",
    "page.toc": "Contents",
    "page.anchor": "Copy a link to this section",
    "page.anchorCopied": "Link to the section copied",
    "page.fnBack": "Back to the text",
    "ed.lost": "The lock went to {by}. Keep a copy of your text before you leave the page.",
    "ed.upload": "Uploading {name} …",
    "ed.menu": "More",
    "new.page": "New page",
    "new.title": "Title",
    "new.area": "Area",
    "new.folder": "Folder",
    "new.folder.ph": "e.g. Household/Kitchen – empty for the main folder",
    "new.ok": "Create",
    "dm.rename": "Rename …",
    "dm.move": "Move …",
    "dm.trash": "Move to trash",
    "dm.editpage": "Edit",
    "rn.title": "Rename",
    "rn.ok": "Rename",
    "mv.title": "Move",
    "mv.ok": "Move",
    "tr.q": "Move “{title}” to the trash?",
    "tr.hint": "It stays in the trash for {days} days and can be put back until then.",
    "tr.ok": "Move to the trash",
    "tr.done": "“{title}” is in the trash.",
    "tr.undo": "Put back",
    "tr.back": "“{title}” is back.",
    "rn.done": "Renamed to “{title}”.",
    "mv.done": "Moved to {folder}.",
    "rd.loading": "Loading PDF …",
    "rd.of": "of {n}",
    "rd.page": "Page",
    "rd.smaller": "Smaller",
    "rd.bigger": "Larger",
    "rd.fit": "Fit",
    "rd.done": "Read",
    "rd.at": "Page {page} of {total}",
    "dd.many": "{n} documents",
    "dd.moved": "{n} documents moved to {folder}.",
    "err.locked": "Being edited by {by} right now.",
    "err.lock required": "The editing lock is missing. Please choose “Edit” again.",
    "err.page changed meanwhile": "The page was changed elsewhere meanwhile. Copy your text, reload the page and paste it again.",
    "err.target exists": "A file with this name already exists there.",
    "err.already in this folder": "The document is in this folder already.",
    "err.nothing changed": "Nothing changed.",
    "err.no write access": "You have no write access for this.",
    "err.archive is read-only": "The archive is mounted read-only – folders with documents can be renamed after the import.",
    "err.invalid folder name": "Invalid folder name: {name}",
    "err.file too large": "The file is too large (50 MB at most).",
    "err.file not found": "The file was not found.",
    "ed.rich": "Formatted",
    "ed.mode": "View while editing",
    "ed.loading": "Loading the editor …",
    "ed.unsafe": "This change cannot be saved from the formatted view without loss. You are in the source now – please check the spot and save there.",
    "ed.loadfail": "The editor could not be loaded.",
    "tb.bold": "Bold",
    "tb.italic": "Italic",
    "tb.strike": "Strikethrough",
    "tb.code": "Inline code",
    "tb.h1": "Heading 1",
    "tb.h2": "Heading 2",
    "tb.h3": "Heading 3",
    "tb.text": "Plain paragraph",
    "tb.bullets": "Bullet list",
    "tb.numbers": "Numbered list",
    "tb.task": "Task (checkbox)",
    "tb.indent": "Indent",
    "tb.outdent": "Outdent",
    "tb.quote": "Quote",
    "tb.codeblock": "Code block",
    "tb.rule": "Divider",
    "tb.link": "Link",
    "tb.image": "Insert picture or file",
    "tb.table": "Insert table",
    "tb.rowadd": "Row below",
    "tb.coladd": "Column to the right",
    "tb.rowdel": "Delete row",
    "tb.coldel": "Delete column",
    "tb.tabledel": "Delete table",
    "tb.undo": "Undo",
    "tb.redo": "Redo",
    "link.title": "Insert link",
    "link.url": "Address",
    "link.ok": "Insert",
    "zoom.tip": "Text size (double click: back to 100 %)",
    "width.tip": "Reading width (double click: back to 85 %)",
    "trash.title": "Trash",
    "in.title": "Inbox",
    "in.drop": "Drop PDFs here or tap to choose",
    "in.dropall": "Let go – into the inbox",
    "in.where": "Or put them into the folder “{folder}” of the Wissen! share (kDrive and the like work too). A subfolder named like an area sets where it goes, e.g. “manuals/Kitchen”. Photos become PDFs.",
    "in.empty": "The inbox is empty.",
    "in.uploading": "Uploading {n} of {total} …",
    "in.uploaded": "{n} file(s) in the inbox.",
    "in.file": "File …",
    "in.file.title": "File: {name}",
    "in.file.ok": "File",
    "in.filed": "Filed: {title}",
    "in.open": "Open",
    "in.ai": "Ask AI",
    "in.ai.busy": "AI is reading …",
    "in.delete": "Delete",
    "in.delete.q": "Delete “{name}” for good?",
    "in.delete.hint": "The file is not in the archive yet. It is deleted from the inbox and does not go to the trash.",
    "in.deleted": "Deleted: {name}",
    "in.dup": "Already in the archive: {path}",
    "in.dup.force": "File anyway",
    "in.nowhere": "no place yet",
    "in.sugg.ai": "Suggested by the AI",
    "in.ai.failed": "No answer from the AI – “Ask AI” tries again",
    "ai.inboxauto.label": "Sort the inbox automatically",
    "ai.inboxauto.hint": "Asks the AI by itself for area, folder and title of every new file in the inbox, unless a subfolder already says where it goes. Filing still waits for your confirmation.",
    "trash.open": "Trash",
    "trash.empty": "The trash is empty.",
    "trash.note": "What lies here is deleted for good after {days} days.",
    "trash.note.never": "The trash is not emptied automatically.",
    "trash.col.title": "Title",
    "trash.col.place": "Was in",
    "trash.col.deleted": "Deleted on",
    "trash.col.left": "Stays for",
    "trash.days": "{n} days",
    "trash.day": "1 day",
    "trash.today": "emptied today",
    "trash.view": "View",
    "trash.restore": "Put back",
    "trash.purge": "Delete for good",
    "trash.purge.q": "Delete “{title}” for good?",
    "trash.purge.hint": "This cannot be undone. The file and its pictures are deleted from the disk.",
    "trash.purged": "“{title}” is deleted for good.",
    "ln.updated": "{n} links on other pages corrected.",
    "ln.updated.one": "1 link on another page corrected.",
    "link.edit": "Change link",
    "link.hint": "Leave empty to remove the link; the text stays.",
    "link.save": "Apply",
    "pins.drag": "Drag to change the order",
    "ver.menu": "Versions …",
    "ver.title": "Versions: {title}",
    "ver.none": "There are no earlier versions of this page yet.",
    "ver.diff": "Compare with now",
    "ver.text": "Text of this version",
    "ver.restore": "Restore this version",
    "ver.same": "This version does not differ from the page as it is now.",
    "ver.legend": "Red: was in this version and is gone now. Green: added since.",
    "ver.restore.q": "Restore the version of {at}? The current text is kept as a version.",
    "ver.restored": "The version of {at} is the page again.",
    "ver.close": "Close",
    "ver.before": "Text before the save",
    "pin.on": "Pin to the start page",
    "pin.off": "Remove from the start page",
    "pin.done": "“{title}” is pinned.",
    "pin.undone": "“{title}” is no longer pinned.",
    "pin.undo": "Undo",
    "err.too many pins": "No more than 200 documents can be pinned.",
    "err.unknown area": "Please choose an area.",
    "err.cannot delete": "The file could not be deleted (inbox folder read-only?).",
    "err.title missing": "Please enter a title.",
    "err.AI is disabled": "AI is not switched on in the settings.",
    "st.areas": "Areas",
    "st.areas.hint": "Display name per area. Leave empty to use the matching account’s display name or the folder name.",
    "st.archive": "Archive folder",
    "st.path": "Path",
    "st.browse": "Browse",
    "st.ok.rw": "exists · readable · writable",
    "st.ok.ro": "exists · read-only",
    "st.missing": "missing or not readable",
    "st.files": "{n} files inside",
    "st.saved": "Saved.",
    "st.choose": "Choose this folder",
    "st.up": "one level up",
    "st.roots": "Available folders",
    "st.nodirs": "no subfolders",
    "err.archive folder not readable": "The archive folder is missing or not readable.",
    "err.absolute path required": "Please enter a full path (starting with /).",
    "ai.intro": "How Wissen! works together with artificial intelligence.",
    "mcp.title": "Access for AI assistants (MCP)",
    "mcp.hint": "Through this access an AI assistant such as Claude can search and read in Wissen! and – with a key that may write – create and change pages. Rights, the editing lock, versions and the trash apply as in the interface.",
    "mcp.on": "Switch MCP access on",
    "mcp.url": "Address",
    "mcp.keys": "The assistant signs in with an API key. Create keys above under “API keys”, read-only or read and write.",
    "mcp.keys.link": "To the API keys",
    "mcp.saved.on": "MCP access is on.",
    "mcp.saved.off": "MCP access is off.",
    "ai.enabled": "Answer questions to the archive with AI",
    "ask.set.title": "Questions to the archive",
    "ask.set.hint": "When you type a question into the search field, Wissen! picks the fitting passages from your pages and PDFs and lets the AI answer from them – naming its sources. Only the question and these passages go to the provider, never the whole archive and never an excluded area. The AI writes nothing into your archive.",
    "ask.btn": "Ask the AI",
    "ask.btn.tip": "Have the AI answer the question in the search field from the archive (Enter)",
    "ask.title": "Answer from the archive",
    "ask.loading": "Looking for the fitting passages and asking the AI …",
    "ask.none": "I found no fitting passage in the archive. Try other words or the ordinary search.",
    "ask.sources": "Sources",
    "ask.page": "page {n}",
    "ask.close": "Close",
    "ask.note": "Answer by {model} in {seconds} s from {n} passages. The AI can be wrong – the sources show where it says so.",
    "ai.provider": "Provider",
    "ai.openai": "Other OpenAI-compatible server",
    "ai.ollama": "Ollama (own server)",
    "ai.baseurl": "Server address",
    "ai.model": "Model",
    "ai.key": "API key",
    "ai.clearkey": "Remove",
    "ai.limit": "Monthly limit (USD)",
    "ai.exclude": "Never send to the AI",
    "ai.test": "Test connection",
    "ai.key.set": "stored ({hint}) – leave empty to keep",
    "ai.key.none": "no key stored yet",
    "ai.key.local": "usually not needed for local servers",
    "ai.price": "{input} $ / {output} $ per million tokens (input / output)",
    "ai.price.none": "unknown price – usage is counted in tokens only",
    "ai.usage": "{month}: {cost} $ spent, {calls} requests",
    "ai.saved": "Saved.",
    "ai.testing": "Testing …",
    "ai.test.ok": "Answer from {model} in {seconds} s: “{text}” ({cost} $)",
    "err.no API key": "No API key stored.",
    "err.API key rejected": "The API key was rejected.",
    "err.monthly limit reached": "The monthly limit has been reached.",
    "err.no server address": "The server address is missing.",
    "err.cannot reach the Anthropic API": "The Anthropic API cannot be reached.",
    "err.unknown model": "The provider does not know the model “{model}”.",
    "err.not an Anthropic key": "This is not an Anthropic key (those start with sk-ant-). Did a password manager fill the field?",
    "ai.other": "Enter another model …",
    "ai.reload": "Reload list",
    "ai.models.loading": "Asking for available models …",
    "ai.models.live": "{n} models from the provider",
    "ai.models.builtin": "Built-in list – could not ask the provider: {reason}",
    "acc.who": "Signed in as {name}",
    "acc.old": "Current password",
    "acc.new": "New password",
    "acc.change": "Change password",
    "acc.ok": "Password changed.",
    "login.code": "Code from the app",
    "login.code.hint": "Or one of your recovery codes.",
    "login.need.code": "Please enter the code from your authenticator app.",
    "login.bad.code": "The code is wrong or was already used.",
    "login.locked": "Too many failed attempts. Please try again in {s} seconds.",
    "login.need.2fa": "From outside, signing in needs a second factor. Set it up at home under Settings → My account.",
    "acc.ok.out": "Password changed. {n} other devices were signed out.",
    "mfa.title": "Second factor",
    "mfa.state.on": "On. From outside, Wissen! asks for the code from the app. {n} recovery codes left.",
    "mfa.state.off": "Not set up. With a second factor, a stolen password is no longer enough to get in from outside.",
    "mfa.setup": "Set up",
    "mfa.scan": "Scan the code with an authenticator app (for example Bitwarden, 2FAS, Aegis or Google Authenticator), then enter the six digits it shows.",
    "mfa.manual": "Or enter it by hand:",
    "mfa.confirm": "Turn on",
    "mfa.codes.hint": "Your recovery codes. Each gets you in once if your phone is gone. Store them safely now, for example in your password manager. Wissen! will not show them again.",
    "mfa.copy": "Copy",
    "mfa.copied": "Copied.",
    "mfa.done": "I have saved them",
    "mfa.renew": "New recovery codes",
    "mfa.off": "Turn off second factor",
    "mfa.code.or": "Code or recovery code",
    "mfa.off.btn": "Turn off",
    "mfa.off.q": "Really turn off the second factor? From outside, the password alone will be enough again.",
    "mfa.off.ok": "The second factor is off.",
    "ses.title": "Signed-in devices",
    "ses.others": "Sign out all others",
    "ses.this": "this device",
    "ses.out": "from outside",
    "ses.in": "home network",
    "ses.mfa": "with code",
    "ses.seen": "last seen {time}",
    "ses.since": "signed in {time}",
    "ses.end": "Sign out",
    "ses.ended": "{n} devices signed out.",
    "usr.mfa": "Second factor",
    "usr.mfa.on": "on",
    "usr.mfa.off": "off",
    "usr.signout": "Sign out on all devices",
    "usr.resettotp": "Reset second factor (if the phone is lost)",
    "set.security": "Security",
    "setup.intro": "Welcome! There is no account yet. Create the first administrator now – more accounts follow later under Settings → Users.",
    "setup.name": "Display name",
    "setup.pass2": "Repeat password",
    "setup.hint": "At least 12 characters. Set up the second factor afterwards under My account.",
    "setup.submit": "Create account",
    "setup.mismatch": "The two passwords differ.",
    "setup.short": "The password needs at least 12 characters.",
    "setup.badname": "User name: lowercase letters, digits, dot, hyphen and underscore only.",
    "setup.outside": "The first setup only works from the home network. Open Wissen! at home or through the VPN.",
    "setup.done": "There is an account already – please sign in.",
    "sys.work": "Background work",
    "sys.f.ocr": "Text recognition for scans",
    "sys.f.ocr.hint": "Reads text from scanned pages so the search finds them. Off: only documents with embedded text become searchable.",
    "sys.f.lang": "Languages",
    "sys.f.pages": "At most pages per document",
    "sys.f.rescan": "Rescan every (min.)",
    "sys.f.workers": "Documents read at the same time",
    "sys.f.hint": "Changes apply at once, no restart. Documents already read are not read again.",
    "sys.f.defaults": "Defaults",
    "sys.f.langs": "Installed: {list}. Join several with +, e.g. deu+eng.",
    "sys.f.nolangs": "Tesseract is not installed, text recognition is not possible.",
    "sys.f.cpus": "The machine has {n} cores. More at once is faster but loads the server more.",
    "sec.nets": "Home network",
    "sec.nets.hint": "Address ranges that count as “at home” (LAN, VPN). Everything else is “outside”. Leave empty for the default.",
    "sec.nets.here": "Your address right now: {ip} ({where}).",
    "sec.nets.in": "counts as home",
    "sec.nets.out": "counts as outside",
    "err.own address": "Your own address {ip} would then no longer count as home. Include its range.",
    "err.not a network": "“{net}” is not an address range (example: 192.168.1.0/24).",
    "err.range": "Please a number from {low} to {high}.",
    "err.languages like deu+eng": "Please give languages like deu+eng.",
    "set.api": "API",
    "api.intro": "Everything the interface does is also available through the REST API under /api/, for scripts, shortcuts or Home Assistant.",
    "api.copy": "Copy",
    "api.del": "Delete",
    "api.copied": "Key copied",
    "api.ref": "All endpoints",
    "api.ref.hint": "Wissen! describes its own API: every endpoint with parameters and response, to try out right in the browser (with your sign-in).",
    "api.open": "Open API reference",
    "api.guide": "Guide with examples",
    "sec.policy": "Sign-in",
    "sec.ext": "From outside only with a second factor",
    "sec.ext.hint": "Accounts without a second factor can then sign in only from the home network. This can only be turned on once your own account has one.",
    "sec.int": "Ask for the second factor at home too",
    "sec.int.hint": "Otherwise the password is enough at home. From outside, Wissen! always asks for the code if an account has a second factor.",
    "sec.without": "Still without a second factor: {names}. These accounts will then only get in from the home network.",
    "sec.ntfy": "Notifications via ntfy",
    "sec.url": "Topic address",
    "sec.token": "Access token",
    "sec.token.set": "saved – leave empty = unchanged",
    "login.or": "or",
    "login.oidc": "Sign in with {name}",
    "login.oidc.unreachable": "{name} is not answering right now. Please sign in here with user and password.",
    "login.oidc.noaccount": "There is no account for you here yet. Please ask the administrator.",
    "login.oidc.denied": "Signing in with {name} was cancelled.",
    "login.oidc.expired": "Signing in took too long. Please try again.",
    "login.oidc.failed": "Signing in with {name} did not work. Please try again.",
    "oidc.title": "Sign-in through Pocket ID",
    "oidc.intro": "Instead of user and password, people sign in with their passkey at Pocket ID (or another OpenID Connect provider). User and password always keep working – so you get in even when the provider is down.",
    "oidc.on": "Turn on",
    "oidc.on.hint": "The sign-in page then shows a second button.",
    "oidc.issuer": "Provider address",
    "oidc.client": "Client ID",
    "oidc.secret": "Client secret",
    "oidc.callback": "Callback address",
    "oidc.copy": "Copy",
    "oidc.copied": "Copied.",
    "oidc.callback.hint": "Enter this at the provider (in Pocket ID: the client's callback URL).",
    "oidc.name": "Text on the button",
    "oidc.name.hint": "“Sign in with …”.",
    "oidc.create": "Create new accounts",
    "oidc.create.hint": "Someone signing in through the provider for the first time gets a plain account without administrator rights. An account with the same user name is linked. Off: existing accounts only.",
    "oidc.linked": "Linked: {names}",
    "oidc.linked.none": "No account linked yet – that happens at the first sign-in through the provider.",
    "oidc.test": "Check connection",
    "oidc.test.ok": "The provider answers ({issuer}).",
    "err.provider address must start with https://": "The provider address must start with https://.",
    "err.provider address, client ID and secret are needed first": "Turning it on needs address, client ID and secret.",
    "err.provider unreachable": "The provider does not answer.",
    "err.provider refused": "The provider refused the request.",
    "err.issuer mismatch": "No matching provider answers at this address.",
    "err.no provider address": "Please enter the provider address first.",
    "usr.oidc": "Pocket ID",
    "sec.when": "Notify on",
    "sec.n.ext": "every sign-in from outside",
    "sec.n.lock": "an account locked after failed attempts",
    "sec.n.2fa": "changes to the second factor and used recovery codes",
    "sec.test": "Test message",
    "sec.test.ok": "Test message sent.",
    "sec.saved": "Saved.",
    "sec.where.in": "You are signed in from the home network.",
    "sec.where.out": "You are signed in from outside.",
    "err.invalid code": "The code is wrong.",
    "err.second factor already on": "The second factor is already on.",
    "err.no second factor being set up": "Please start the setup again.",
    "err.set up your own second factor first": "Set up the second factor for your own account first, or you would lock yourself out from outside.",
    "err.ntfy address must start with http:// or https://": "The ntfy address must start with http:// or https://.",
    "err.cross-site request refused": "Request from a foreign page refused.",
    "err.only for personal accounts": "This only works with a personal account.",
    "err.not configured": "Enter a topic address and save first.",
    "usr.new": "New user",
    "usr.edit": "Edit user {name}",
    "usr.name": "User",
    "usr.display": "Display name",
    "usr.pass": "Password",
    "usr.pass.keep": "leave empty = unchanged",
    "usr.role": "Role",
    "usr.areas": "Areas",
    "usr.admin": "Administrator (sees all areas, may change settings)",
    "usr.adminrole": "Admin",
    "usr.userrole": "User",
    "usr.all": "all",
    "usr.none": "none",
    "usr.delete.q": "Really delete user {name}?",
    "perm.none": "no access",
    "perm.read": "read",
    "perm.write": "read + write",
    "btn.cancel": "Cancel",
    "btn.save": "Save",
    "btn.edit": "Edit",
    "btn.delete": "Delete",
    "sys.version": "Version",
    "sys.docs": "Documents",
    "sys.scan": "Last scan",
    "sys.texts": "Texts extracted",
    "sys.ocr": "Pages via OCR",
    "sys.ocrstate": "Text recognition (OCR)",
    "sys.on": "active",
    "sys.off": "not available",
    "sys.err.title": "Documents without readable text",
    "sys.err.hint": "These documents open fine, only their text is missing from the full-text search. Title and folder still find them.",
    "sys.err.password": "password-protected – Wissen! cannot read the text",
    "sys.err.missing": "file was missing while reading – will be retried",
    "sys.err.damaged": "file damaged or not a valid PDF",
    "sys.err.other": "Unknown error",
    "sys.err.retry": "Read again",
    "sys.err.retried": "{n} document(s) are being read again.",
    "sys.errors": "Read errors",
    "sys.mode": "Archive",
    "sys.readonly": "read-only",
    "sys.writable": "writable",
    "sys.rescan": "Rescan folders now",
    "sys.rescan.ok": "Scan started.",
    "err.user exists": "This user already exists.",
    "err.invalid user name": "Only lowercase letters, digits, . _ - allowed.",
    "err.last administrator": "The last administrator cannot be removed.",
    "err.wrong password": "Current password is wrong.",
    "err.cannot delete yourself": "You cannot delete yourself.",
    "err.cannot remove your own admin role": "You cannot give up your own admin role.",
    "err.password too short (min. 12)": "The password needs at least 12 characters.",
  },
};
const LANGS = ['de', 'en', 'fr', 'it'];
// the account's choice (remembered in this browser), else the browser language
let LANG = (() => {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('wissen.lang')); } catch { /* none */ }
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'de').slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : 'en';
})();
const t = (key, vars = {}) =>
  ((I18N[LANG] || {})[key] || (LANG !== 'de' && I18N.en[key]) || I18N.de[key] || key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');

function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
}

// --------------------------------------------------------------- storage

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem('wissen.' + key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('wissen.' + key, JSON.stringify(value)); } catch { /* ignore */ }
  },
};

// ------------------------------------------------------------------- api

// this tab, so that it can skip the change events it caused itself (see Live)
const CLIENT_ID = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());

async function api(path, options = {}) {
  const res = await fetch('api/' + path, {
    credentials: 'same-origin',
    ...options,
    headers: { 'X-Client-Id': CLIENT_ID, ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(options.headers || {}) },
  });
  if (res.status === 401) { showLogin(); throw new Error('unauthorized'); }
  if (!res.ok) {
    let detail = `${res.status} ${res.statusText}`;
    let info = null;
    try { detail = (await res.json()).detail || detail; } catch { /* keep */ }
    if (detail && typeof detail === 'object') { info = detail; detail = detail.code || `${res.status}`; }
    const err = new Error(detail);
    err.status = res.status;
    err.info = info;
    throw err;
  }
  return res.json();
}

// ----------------------------------------------------------------- state

const PAGE = 200;
const AREA_COLORS = ['#0070f2', '#c35500', '#188918', '#a100c2', '#d20a0a', '#007c87', '#5d36ff', '#8f6a00'];

const State = {
  areas: [],          // [{name, count}]
  active: new Set(),  // selected areas
  folder: store.get('folder', ''),
  recursive: store.get('recursive', true),
  kind: store.get('kind', ''),   // '' = pages and PDFs, 'md' = only pages, 'pdf' = only PDFs
  sort: 'date',           // date/title/area; searches too are sorted, newest first by default
  desc: true,
  best: false,            // while searching: best hits first instead of the column order
  query: '',
  open: new Set(store.get('open', [])),
  items: [],
  total: 0,
  selected: null,
  me: null,
  tags: new Set(),    // tag filter (all must match)
  sel: new Set(),     // ids ticked in the list
  tagList: [],        // [{name, count}]
  pins: [],           // documents pinned to the start page, in their order
  shelves: new Set(), // folders shown as a shelf of covers (follows the account)
  shelfSort: store.get('shelfSort', 'title:desc'),  // own order on a shelf: highest issue number first
  reading: {},        // PDF id -> {page, total, done}: how far this account got (follows the account)
};

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const areaColor = name => AREA_COLORS[Math.max(0, State.areas.findIndex(a => a.name === name)) % AREA_COLORS.length];
const areaLabel = name => {
  if (!name) return t('area.none');
  const area = State.areas.find(a => a.name === name);
  return (area && area.label) || name;
};
const highlight = s => esc(s).replace(/\x02/g, '<mark>').replace(/\x03/g, '</mark>');
const errText = e => {
  if (e.info && e.info.code === 'locked') return t('err.locked', { by: e.info.by });
  const bad = /^invalid folder name: (.+)$/.exec(e.message);
  if (bad) return t('err.invalid folder name', { name: bad[1] });
  const k = 'err.' + e.message;
  if (I18N[LANG][k]) return t(k);
  const m = /^unknown model: (.+)$/.exec(e.message);
  if (m) return t('err.unknown model', { model: m[1] });
  const own = /^your own address (.+) would no longer count as home$/.exec(e.message);
  if (own) return t('err.own address', { ip: own[1] });
  const net = /^not a network: (.+)$/.exec(e.message);
  if (net) return t('err.not a network', { net: net[1] });
  const range = /^(\w+) must be between (\d+) and (\d+)$/.exec(e.message);
  if (range) return t('err.range', { low: range[2], high: range[3] });
  return e.message;
};

function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  if (LANG === 'de') return `${d}.${m}.${y}`;
  return LANG === 'en' ? iso : `${d}/${m}/${y}`;
}

// ----------------------------------------------------------------- theme

const THEMES = ['system', 'light', 'dark'];
let mermaidTheme = null;   // colours the diagrams were last drawn in (see drawChart)
function applyTheme(theme) {
  const dark = theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  $('theme-dark').disabled = !dark;
  $('theme-light').disabled = dark;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';   // code colours (vendor/highlight/theme.css)
  $('btn-theme').textContent = { system: '◐', light: '☀', dark: '☾' }[theme];
  if (mermaidTheme && mermaidTheme !== (dark ? 'dark' : 'default')) redrawCharts();
}
let theme = store.get('theme', 'system');
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => applyTheme(theme));

// ----------------------------------------------------------------- views

async function showLogin() {
  Live.stop();
  $('view-app').hidden = true;
  $('view-login').hidden = false;
  let setup = { needed: false, home: true };
  try { setup = await (await fetch('api/setup')).json(); } catch { /* keep the sign-in */ }
  $('login-form').hidden = setup.needed;
  $('setup-form').hidden = !setup.needed;
  $('login-oidc').hidden = !setup.provider;
  if (setup.provider) $('login-oidc-btn').textContent = t('login.oidc', { name: setup.provider });
  const reason = new URLSearchParams(location.search).get('oidc');
  if (reason) {
    history.replaceState(null, '', location.pathname + location.hash);
    $('login-error').textContent = t('login.oidc.' + reason, { name: setup.provider || 'Pocket ID' });
    $('login-error').hidden = false;
  }
  if (setup.needed && !setup.home) {
    $('setup-error').textContent = t('setup.outside');
    $('setup-error').hidden = false;
  }
  $(setup.needed ? 'setup-user' : 'login-user').focus();
}

async function showApp() {
  $('view-login').hidden = true;
  $('view-app').hidden = false;
  State.me = await api('me');
  if (LANGS.includes(State.me.language) && State.me.language !== LANG) {
    store.set('lang', State.me.language);       // the account's language wins
    if (store.get('lang', null) === State.me.language) { location.reload(); return; }
  }
  document.querySelectorAll('.admin-only').forEach(el => { el.hidden = !State.me.is_admin; });
  setView({ zoom: State.me.zoom, width: State.me.width }, false);      // as this account left it
  State.shelves = new Set(State.me.shelves || []);
  for (const id of ['btn-new', 'start-new', 'tree-newfolder']) $(id).hidden = !(State.me.write_areas || []).length;
  const areas = await api('areas');
  State.areas = areas;
  const saved = store.get('areas', null);
  State.active = new Set(areas.map(a => a.name).filter(n => !saved || saved.includes(n)));
  if (!State.active.size) State.active = new Set(areas.map(a => a.name));
  $('chk-recursive').checked = State.recursive;
  renderChips();
  // opening Wissen! lands on the start page; "#/" stays the archive list
  if (!location.hash || location.hash === '#') history.replaceState(null, '', '#/start');
  route();
  await loadOpen();
  await Promise.all([loadTree(), loadReading(), loadStatus(), loadTags(), loadPins().catch(() => null)]);
  await loadDocs();
  loadUpdate();
  Live.start();
}

// ------------------------------------------------------------------ live

// The server says what changed (/api/events): another tab, another device, the API, MCP or a
// scan. Only the topic comes along; this page reloads what it shows, with its own rights.
// An open editor is never touched: it only learns that its page changed elsewhere.
const Live = {
  src: null,
  pending: new Set(),
  timer: null,
  start() {
    if (!window.EventSource || (this.src && this.src.readyState !== EventSource.CLOSED)) return;
    this.src = new EventSource('api/events');
    this.src.addEventListener('change', ev => {
      let data;
      try { data = JSON.parse(ev.data); } catch { return; }
      if (data.origin === CLIENT_ID) return;       // this tab did it and shows it already
      data.topics.forEach(topic => this.pending.add(topic));
      this.later();
    });
    this.src.addEventListener('resync', () => {     // restart or long away: events got lost
      ['docs', 'inbox'].forEach(topic => this.pending.add(topic));
      this.later();
    });
  },
  stop() {
    if (this.src) this.src.close();
    this.src = null;
  },
  later() {                                         // a burst of changes, one reload
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.apply(), 300);
  },
  async apply() {
    if (document.hidden || !State.me) return;       // caught up when the tab is shown again
    const topics = this.pending;
    this.pending = new Set();
    try {
      if (topics.has('docs')) {
        await refreshAreas();
        loadTree();
        loadDocs(false, true);
        loadTags();
        loadPins().catch(() => null);
        if (!$('startpage').hidden) loadStart();
        if (!$('trashpage').hidden) loadTrash();
        if (!$('pagepage').hidden && Page.doc) livePage();
      }
      if (topics.has('docs') || topics.has('inbox')) loadStatus();
      if (topics.has('inbox') && !$('inboxpage').hidden) loadInbox();
    } catch { /* the next change tries again */ }
  },
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && Live.pending.size) Live.apply(); });

// the page being read changed elsewhere: show the new text where the reader was; while editing only say so
async function livePage() {
  const shown = Page.doc;
  let now;
  try { now = await api('documents/' + shown.id); } catch (e) {
    if (e.status === 404) toast(esc(t('live.gone')));
    return;
  }
  if (now.sha256 === shown.sha256 && now.path === shown.path) return;
  if (Edit.on) { toast(esc(t('live.changed'))); return; }
  const body = $('page-body');
  const top = body.scrollTop, outer = document.scrollingElement.scrollTop;
  await openPageView(shown.id);
  body.scrollTop = top;
  document.scrollingElement.scrollTop = outer;
}

// a new or renamed area elsewhere: the chips follow, the choice made here stays
async function refreshAreas() {
  const areas = await api('areas');
  const before = State.areas.map(a => a.name);
  const all = before.every(n => State.active.has(n));
  State.areas = areas;
  const names = areas.map(a => a.name);
  State.active = new Set(names.filter(n => State.active.has(n) || (all && !before.includes(n))));
  if (!State.active.size) State.active = new Set(names);
  renderChips();
}

// ----------------------------------------------------------------- chips

function renderChips() {
  const box = $('area-chips');
  box.innerHTML = '';
  if (State.areas.length < 2) return;
  for (const area of State.areas) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.setAttribute('aria-pressed', State.active.has(area.name));
    chip.innerHTML = `<span class="chip__dot" style="--dot:${areaColor(area.name)}"></span>${esc(areaLabel(area.name))}`;
    chip.addEventListener('click', () => {
      if (State.active.has(area.name)) State.active.delete(area.name); else State.active.add(area.name);
      if (!State.active.size) State.active.add(area.name);
      store.set('areas', [...State.active]);
      renderChips();
      loadTree();
      loadDocs();
      loadTags();
    });
    box.appendChild(chip);
  }
}

const areaParam = () => 'areas=' + encodeURIComponent([...State.active].join(','));

// ------------------------------------------------------------------ tree

let treeData = null;

async function loadTree() {
  treeData = await api('tree?' + areaParam());
  renderTree();
}

function renderTree() {
  const box = $('tree');
  box.innerHTML = '';
  const all = { ...treeData, name: t('tree.all'), path: '' };
  addNode(box, all, 0);
}

function addNode(box, node, depth) {
  const hasKids = node.children.length > 0;
  const isOpen = depth === 0 || State.open.has(node.path);
  const row = document.createElement('div');
  row.className = 'tree-row' + (node.path === State.folder ? ' is-selected' : '');
  row.style.setProperty('--depth', depth);
  row.setAttribute('role', 'treeitem');
  const dots = State.active.size > 1 && node.areas.length < State.active.size
    ? `<span class="tree-dots">${node.areas.map(a => `<span class="area-dot" style="--dot:${areaColor(a)}" title="${esc(areaLabel(a))}"></span>`).join('')}</span>`
    : '';
  if (!node.count && depth > 0) row.classList.add('is-empty');
  row.innerHTML =
    `<span class="tree-caret${isOpen ? ' is-open' : ''}">${hasKids && depth > 0 ? '›' : ''}</span>` +
    `<span class="tree-name">${esc(node.name)}</span>${dots}` +
    `<span class="tree-count">${node.count}</span>`;
  box.appendChild(row);

  row.querySelector('.tree-caret').addEventListener('click', ev => {
    if (!hasKids || depth === 0) return;
    ev.stopPropagation();
    toggleOpen(node.path);
  });
  dropTarget(row, node, hasKids && depth > 0 && !isOpen);
  row.addEventListener('contextmenu', ev => {
    if (folderMenu(ev.clientX, ev.clientY, node)) ev.preventDefault();
  });
  longPress(row, (x, y) => folderMenu(x, y, node));
  row.addEventListener('click', () => {
    if (hasKids && depth > 0 && State.folder === node.path) { toggleOpen(node.path); return; }
    if (hasKids && depth > 0) State.open.add(node.path);
    selectFolder(node.path);
  });

  if (hasKids && isOpen) node.children.forEach(child => addNode(box, child, depth + 1));
}

function toggleOpen(path) {
  if (State.open.has(path)) State.open.delete(path); else State.open.add(path);
  saveOpen();
  renderTree();
}

// Which folders are expanded is kept per person on the server (and in the
// browser as a fallback), so it follows the account to other devices.
let saveOpenTimer = null;
function saveOpen() {
  store.set('open', [...State.open]);
  clearTimeout(saveOpenTimer);
  saveOpenTimer = setTimeout(flushOpen, 600);
}
function flushOpen() {
  if (!saveOpenTimer) return;
  saveOpenTimer = null;
  fetch('api/me/prefs', {
    method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tree_open: [...State.open] }),
  }).catch(() => {});
}
addEventListener('pagehide', flushOpen);

async function loadOpen() {
  try {
    const prefs = await api('me/prefs');
    if (prefs.tree_open.length || !State.open.size) State.open = new Set(prefs.tree_open);
    else saveOpen();                       // first time: take over what this browser had
  } catch { /* keep the browser's copy */ }
  openAncestors(State.folder);
}

function openAncestors(path) {
  const parts = path ? path.split('/') : [];
  for (let i = 1; i < parts.length; i++) State.open.add(parts.slice(0, i).join('/'));
}

function setAllOpen(open) {
  if (!treeData) return;
  if (open) {
    const walk = node => node.children.forEach(c => { if (c.children.length) { State.open.add(c.path); walk(c); } });
    walk(treeData);
  } else {
    State.open.clear();
  }
  saveOpen();
  renderTree();
}

// logo and name: back to the archive, all folders, no search, filter or preview
function goHome() {
  closePreview();
  State.best = false;
  $('chk-best').checked = false;
  selectFolder('');
  if (location.hash !== '#/start') location.hash = '#/start'; else loadStart();
}

function selectFolder(path) {
  State.folder = path;
  store.set('folder', path);
  openAncestors(path);
  saveOpen();
  $('search').value = '';
  State.query = '';
  State.tags.clear();
  $('tree-panel').classList.remove('is-open');
  renderTree();
  loadDocs();
  loadTags();
}

// ----------------------------------------------------------------- list

let listToken = 0;

async function loadDocs(append = false, keep = false) {
  const token = ++listToken;
  const offset = append ? State.items.length : 0;
  const searching = State.query.trim().length > 0;
  const params = [
    areaParam(),
    // a search or a tag filter always covers the whole archive (of the chosen areas)
    'folder=' + encodeURIComponent(searching || State.tags.size ? '' : State.folder),
    'recursive=' + (searching || State.recursive),
    'tags=' + encodeURIComponent([...State.tags].join(',')),
    'kind=' + State.kind,
    'q=' + encodeURIComponent(State.query),
    'sort=' + (showsShelf() ? State.shelfSort.split(':')[0] : bestFirst() ? 'relevance' : State.sort),
    'desc=' + (showsShelf() ? State.shelfSort.endsWith(':desc') : State.desc),
    // keep: reload as many as are shown, so the list does not jump back to the top
    'limit=' + (keep ? Math.max(PAGE, State.items.length) : PAGE),
    'offset=' + offset,
  ].join('&');
  const data = await api('documents?' + params);
  if (token !== listToken) return;
  State.items = append ? State.items.concat(data.items) : data.items;
  State.total = data.total;
  renderList();
}

// clicking a column head sorts by it, clicking again turns the order round
function bestFirst() { return State.best && State.query.trim().length > 0; }

function setSort(key) {
  if (bestFirst()) {  // a column click wins over "best hits first"
    State.best = false;
    $('chk-best').checked = false;
    State.desc = key === 'date';
    State.sort = key;
    return loadDocs();
  }
  if (State.sort === key) State.desc = !State.desc;
  else State.desc = key === 'date';  // dates newest first, names A–Z
  State.sort = key;
  loadDocs();
}

function renderSortHeads() {
  const current = bestFirst() ? '' : State.sort;
  $('best-wrap').hidden = !State.query.trim();
  document.querySelectorAll('[data-sort-col]').forEach(th => {
    const on = th.dataset.sortCol === current;
    th.classList.toggle('is-sorted', on);
    th.setAttribute('aria-sort', on ? (State.desc ? 'descending' : 'ascending') : 'none');
    th.querySelector('.sort-arrow').textContent = on ? (State.desc ? '▼' : '▲') : '';
    th.querySelector('.sort-head').title = t('sort.by', { col: t('col.' + th.dataset.sortCol) });
  });
}

function renderList() {
  renderSortHeads();
  const searching = State.query.trim().length > 0 || State.tags.size > 0;
  const folderName = State.folder ? State.folder.split('/').pop() : t('tree.all');
  $('list-title').textContent = State.query.trim() ? `${t('list.search')}: ${State.query}`
    : (State.tags.size ? t('tags.filter') + ':' : folderName);
  $('list-tagfilter').innerHTML = [...State.tags].map(tag =>
    `<button type="button" class="tag tag--filter" data-tag="${esc(tag)}" title="${esc(t('tags.del'))}">${esc(tag)} ×</button>`).join('');
  $('list-tagfilter').querySelectorAll('[data-tag]').forEach(b => b.addEventListener('click', () => toggleTagFilter(b.dataset.tag)));
  $('list-count').textContent = State.items.length < State.total
    ? t('count.of', { n: State.items.length, total: State.total })
    : t('status.docs', { n: State.total });

  const shelf = showsShelf();
  $('view-switch').hidden = searching;
  $('view-switch').querySelectorAll('[data-view]').forEach(b =>
    b.setAttribute('aria-pressed', String((b.dataset.view === 'shelf') === shelf)));
  $('doc-table').hidden = shelf;
  $('doc-shelf').hidden = !shelf;
  $('shelf-sort').hidden = !shelf;
  $('shelf-toc').hidden = !shelf || !(State.status && State.status.ask) || !State.items.some(d => d.ext === 'pdf' && canWrite(d));
  if (shelf) {
    $('doc-rows').innerHTML = '';
    renderShelf(searching || State.recursive);
    renderBulk();
    $('list-empty').hidden = State.items.length > 0;
    $('btn-more').hidden = State.items.length >= State.total;
    return;
  }
  $('doc-shelf').innerHTML = '';
  const rows = $('doc-rows');
  rows.innerHTML = '';
  const showFolder = searching || State.recursive;
  for (const doc of State.items) {
    const tr = document.createElement('tr');
    tr.className = 'fd-table__row' + (State.selected && State.selected.id === doc.id ? ' is-selected' : '');
    const sub = (showFolder && (searching || doc.folder !== State.folder)
      ? `<div class="doc-folder">${esc(doc.folder || t('tree.root'))}</div>` : '') +
      (doc.snippet ? `<div class="doc-snippet">${highlight(doc.snippet)}</div>` : '');
    const shownTags = [...new Set([...(doc.page_tags || []), ...(doc.tags || [])])];
    const tags = shownTags.length
      ? `<div class="tag-row">${shownTags.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>` : '';
    tr.innerHTML =
      `<td class="fd-table__cell col-check"><input type="checkbox"${State.sel.has(doc.id) ? ' checked' : ''} aria-label="${esc(doc.title)}"></td>` +
      `<td class="fd-table__cell col-date">${esc(formatDate(doc.date))}</td>` +
      `<td class="fd-table__cell"><div class="doc-title"><span class="doc-kind doc-kind--${esc(doc.ext)}" title="${esc(t(doc.ext === 'md' ? 'kind.page' : 'kind.pdf'))}">${doc.ext === 'md' ? '¶' : 'PDF'}</span>${esc(doc.title)}</div>${tags}${sub}</td>` +
      `<td class="fd-table__cell col-area"><span class="doc-area"><span class="area-dot" style="--dot:${areaColor(doc.area)}"></span>${esc(areaLabel(doc.area))}</span></td>` +
      `<td class="fd-table__cell col-menu"><button type="button" class="doc-menu" title="${esc(t('dm.menu'))}" aria-label="${esc(t('dm.menu'))}">⋯</button></td>`;
    const box = tr.querySelector('.col-check input');
    box.addEventListener('click', ev => ev.stopPropagation());
    box.addEventListener('change', () => {
      if (box.checked) State.sel.add(doc.id); else State.sel.delete(doc.id);
      renderBulk();
    });
    tr.querySelector('.col-check').addEventListener('click', ev => ev.stopPropagation());
    tr.addEventListener('click', () => openPreview(doc));
    draggableDoc(tr, doc);
    const menuBtn = tr.querySelector('.doc-menu');
    menuBtn.addEventListener('click', ev => { ev.stopPropagation(); docMenu(menuBtn, doc); });
    tr.querySelector('.col-menu').addEventListener('click', ev => ev.stopPropagation());
    rows.appendChild(tr);
  }
  renderBulk();
  $('list-empty').hidden = State.items.length > 0;
  $('btn-more').hidden = State.items.length >= State.total;
}

// ---------------------------------------------------------------- shelf
// A folder can show its documents as covers (first page) instead of rows – for magazines and
// the like. Which folders do is kept with the account; a search always shows the list.

function showsShelf() {
  return !State.query.trim() && !State.tags.size && State.shelves.has(State.folder);
}

async function setShelf(on) {
  const folder = State.folder;
  if (on === State.shelves.has(folder)) return;
  if (on) State.shelves.add(folder); else State.shelves.delete(folder);
  loadDocs();      // the shelf keeps its own order
  try {
    const r = await api('me/shelf', { method: 'PUT', body: JSON.stringify({ folder, shelf: on }) });
    State.shelves = new Set(r.shelves);
  } catch (e) {
    if (on) State.shelves.delete(folder); else State.shelves.add(folder);
    loadDocs();
    toast(esc(errText(e)));
  }
}

function setShelfSort(value) {
  State.shelfSort = value;
  store.set('shelfSort', value);
  loadDocs();
}

function renderShelf(showFolder) {
  const box = $('doc-shelf');
  $('shelf-sort').value = State.shelfSort;
  box.innerHTML = '';
  for (const doc of State.items) {
    const card = document.createElement('div');
    card.className = 'shelf-card' + (State.selected && State.selected.id === doc.id ? ' is-selected' : '');
    const cover = doc.ext === 'pdf'
      ? `<img src="api/documents/${esc(doc.id)}/thumb?v=${esc((doc.sha256 || '').slice(0, 12))}" alt="" loading="lazy" decoding="async">`
      : `<span class="shelf-card__none" aria-hidden="true">¶</span>`;
    const sub = [formatDate(doc.date), showFolder && doc.folder !== State.folder ? (doc.folder || t('tree.root')) : '']
      .filter(Boolean).map(esc).join(' · ');
    card.innerHTML =
      `<button type="button" class="shelf-card__open" title="${esc(doc.title)}">` +
        `<span class="shelf-card__cover">${cover}</span>` +
        `<span class="shelf-card__title">${esc(doc.title)}</span>` +
        (sub ? `<span class="shelf-card__sub">${sub}</span>` : '') +
      `</button>` +
      `<button type="button" class="doc-menu" title="${esc(t('dm.menu'))}" aria-label="${esc(t('dm.menu'))}">⋯</button>`;
    const img = card.querySelector('img');
    if (img) img.addEventListener('error', () => {
      img.replaceWith(Object.assign(document.createElement('span'), { className: 'shelf-card__none', textContent: 'PDF' }));
    }, { once: true });
    card.querySelector('.shelf-card__open').addEventListener('click', () => {
      if (doc.ext === 'pdf') location.hash = '#/pdf/' + doc.id; else openPreview(doc);
    });
    const read = State.reading[doc.id];
    if (read) {
      const coverBox = card.querySelector('.shelf-card__cover');
      if (read.done) coverBox.insertAdjacentHTML('beforeend', `<span class="shelf-card__done" title="${esc(t('rd.done'))}">✓</span>`);
      else if (read.total > 1 && read.page > 1) coverBox.insertAdjacentHTML('beforeend',
        `<span class="shelf-card__progress" title="${esc(t('rd.at', { page: read.page, total: read.total }))}"><span style="width:${Math.round(100 * read.page / read.total)}%"></span></span>`);
    }
    if (img) img.draggable = false;       // the card is dragged, not the picture (that would look like a file)
    draggableDoc(card, doc);
    const menuBtn = card.querySelector('.doc-menu');
    menuBtn.addEventListener('click', ev => { ev.stopPropagation(); docMenu(menuBtn, doc); });
    box.appendChild(card);
  }
}

// ------------------------------------------------------- move by dragging
// Rows of the list and covers on the shelf can be dragged onto a folder of the tree. Ticked
// documents go together when one of them is dragged. A document stays in its area unless the
// target folder exists only in one other area it may write to.

const DRAG_TYPE = 'application/x-wissen-docs';
let dragDocs = null;
let dragOpenTimer = null;

function draggableDoc(el, doc) {
  if (!canWrite(doc)) return;
  el.draggable = true;
  el.addEventListener('dragstart', ev => {
    const many = State.sel.has(doc.id) ? State.items.filter(d => State.sel.has(d.id) && canWrite(d)) : [doc];
    dragDocs = many;
    ev.dataTransfer.effectAllowed = 'move';
    ev.dataTransfer.setData(DRAG_TYPE, many.map(d => d.id).join(','));
    ev.dataTransfer.setData('text/plain', many.map(d => d.title).join('\n'));
    const ghost = $('drag-ghost');
    ghost.textContent = many.length > 1 ? t('dd.many', { n: many.length }) : doc.title;
    ev.dataTransfer.setDragImage(ghost, 12, 12);
    document.body.classList.add('is-dragging-docs');
  });
  el.addEventListener('dragend', endDocDrag);
}

function endDocDrag() {
  dragDocs = null;
  clearTimeout(dragOpenTimer);
  document.body.classList.remove('is-dragging-docs');
  document.querySelectorAll('.tree-row.is-drop').forEach(r => r.classList.remove('is-drop'));
}

function dropTarget(row, node, closed) {
  row.addEventListener('dragenter', ev => {
    if (!dragDocs) return;
    ev.preventDefault();
    row.classList.add('is-drop');
    clearTimeout(dragOpenTimer);
    if (closed) dragOpenTimer = setTimeout(() => { State.open.add(node.path); saveOpen(); renderTree(); }, 700);
  });
  row.addEventListener('dragover', ev => {
    if (!dragDocs) return;
    ev.preventDefault();
    ev.dataTransfer.dropEffect = 'move';
    row.classList.add('is-drop');
  });
  row.addEventListener('dragleave', ev => {
    if (row.contains(ev.relatedTarget)) return;
    row.classList.remove('is-drop');
    clearTimeout(dragOpenTimer);
  });
  row.addEventListener('drop', ev => {
    if (!dragDocs) return;
    ev.preventDefault();
    const docs = dragDocs;
    endDocDrag();
    moveByDrop(docs, node);
  });
}

function dropArea(doc, node) {
  if (!node.path || node.areas.includes(doc.area)) return doc.area;
  const other = node.areas.filter(a => (State.me.write_areas || []).includes(a));
  return other.length === 1 ? other[0] : doc.area;
}

async function moveByDrop(docs, node) {
  const back = [];
  const errors = [];
  let last = null;
  for (const doc of docs) {
    const area = dropArea(doc, node);
    if (area === doc.area && (doc.folder || '') === node.path) continue;
    try {
      last = await api(`documents/${doc.id}/move`, { method: 'POST', body: JSON.stringify({ folder: node.path, area }) });
      back.push({ id: last.id, area: doc.area, folder: doc.folder || '' });
    } catch (e) { errors.push(`${doc.title}: ${errText(e)}`); }
  }
  if (errors.length) toast(esc(errors.join(' · ')), null, 15000);
  if (!back.length) return;
  State.sel.clear();
  const place = [areaLabel(last.area), ...(last.folder ? last.folder.split('/') : [])].join(' › ');
  if (!errors.length) {
    toast(esc(back.length > 1 ? t('dd.moved', { n: back.length, folder: place }) : t('mv.done', { folder: place })),
      { label: t('tb.undo'), run: async () => {
        for (const b of back) {
          try { await api(`documents/${b.id}/move`, { method: 'POST', body: JSON.stringify({ folder: b.folder, area: b.area }) }); }
          catch (e) { toast(esc(errText(e))); }
        }
        afterChange(null);
      } });
  }
  afterChange(null);
}

// --------------------------------------------------------------- layout

const Layout = {
  treeWidth: store.get('treeWidth', null),       // px
  pvPos: store.get('previewPos', 'right'),        // 'right' | 'bottom'
  pvSize: store.get('previewSize', {}),           // { right: px, bottom: px }
};

function applyLayout() {
  const root = document.documentElement.style;
  if (Layout.treeWidth) root.setProperty('--tree-w', Layout.treeWidth + 'px');
  const bottom = Layout.pvPos === 'bottom';
  $('work').classList.toggle('work--bottom', bottom);
  const size = Layout.pvSize[Layout.pvPos];
  if (size) $('preview').style.setProperty('--pv-size', size + 'px');
  else $('preview').style.removeProperty('--pv-size');
  const btn = $('pv-layout');
  btn.textContent = (bottom ? '\u25E8 ' : '\u2B13 ') + t(bottom ? 'pv.lay.right' : 'pv.lay.bottom');
  btn.title = t(bottom ? 'pv.right' : 'pv.bottom');
  btn.setAttribute('aria-label', btn.title);
}

function makeSplitter(handle, onMove, onEnd) {
  handle.addEventListener('pointerdown', ev => {
    ev.preventDefault();
    handle.setPointerCapture(ev.pointerId);
    handle.classList.add('is-dragging');
    document.body.classList.add('is-resizing');
    const move = e => onMove(e);
    const up = () => {
      handle.releasePointerCapture(ev.pointerId);
      handle.classList.remove('is-dragging');
      document.body.classList.remove('is-resizing');
      handle.removeEventListener('pointermove', move);
      handle.removeEventListener('pointerup', up);
      handle.removeEventListener('pointercancel', up);
      onEnd();
    };
    handle.addEventListener('pointermove', move);
    handle.addEventListener('pointerup', up);
    handle.addEventListener('pointercancel', up);
  });
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function initLayout() {
  applyLayout();
  makeSplitter($('split-tree'), e => {
    const left = $('archive-layout').getBoundingClientRect().left;
    Layout.treeWidth = Math.round(clamp(e.clientX - left, 160, window.innerWidth * 0.5));
    document.documentElement.style.setProperty('--tree-w', Layout.treeWidth + 'px');
  }, () => store.set('treeWidth', Layout.treeWidth));

  makeSplitter($('split-preview'), e => {
    const box = $('work').getBoundingClientRect();
    const size = Layout.pvPos === 'bottom'
      ? clamp(box.bottom - e.clientY, 160, box.height - 120)
      : clamp(box.right - e.clientX, 260, box.width - 260);
    Layout.pvSize[Layout.pvPos] = Math.round(size);
    $('preview').style.setProperty('--pv-size', Layout.pvSize[Layout.pvPos] + 'px');
  }, () => store.set('previewSize', Layout.pvSize));

  // double click resets to the default size
  $('split-tree').addEventListener('dblclick', () => {
    Layout.treeWidth = null;
    store.set('treeWidth', null);
    document.documentElement.style.removeProperty('--tree-w');
  });
  $('split-preview').addEventListener('dblclick', () => {
    delete Layout.pvSize[Layout.pvPos];
    store.set('previewSize', Layout.pvSize);
    applyLayout();
  });

  const sideSplitter = (handleId, varName, storeKey, fromRight) => {
    const saved = store.get(storeKey, null);
    if (saved) document.documentElement.style.setProperty(varName, saved + 'px');
    let width = saved;
    makeSplitter($(handleId), e => {
      const box = $(handleId).parentElement.getBoundingClientRect();
      width = Math.round(clamp(fromRight ? box.right - e.clientX : e.clientX - box.left, 180, box.width * 0.6));
      document.documentElement.style.setProperty(varName, width + 'px');
    }, () => store.set(storeKey, width));
    $(handleId).addEventListener('dblclick', () => {
      store.set(storeKey, null);
      document.documentElement.style.removeProperty(varName);
    });
  };

  $('pv-layout').addEventListener('click', () => {
    Layout.pvPos = Layout.pvPos === 'bottom' ? 'right' : 'bottom';
    store.set('previewPos', Layout.pvPos);
    applyLayout();
  });
}

// -------------------------------------------------------------- preview

function openPreview(doc) {
  State.selected = doc;
  const url = `api/documents/${doc.id}/file`;
  $('pv-title').textContent = doc.title;
  // the folder is a link: jump to it in the tree, the preview stays open
  $('pv-sub').innerHTML = [formatDate(doc.date), areaLabel(doc.area)].filter(Boolean).map(esc)
    .concat(`<a href="#" class="pv-folder" title="${esc(t('pv.gofolder'))}">${esc((doc.folder || t('tree.root')).replaceAll('/', ' › '))}</a>`)
    .join(' · ');
  $('pv-sub').querySelector('.pv-folder').addEventListener('click', ev => {
    ev.preventDefault();
    const keep = State.selected;
    selectFolder(doc.folder || '');
    if (matchMedia('(max-width: 900px)').matches) closePreview();   // phone: the preview covers the list
    else State.selected = keep;
    setTimeout(() => document.querySelector('.tree-row.is-selected')?.scrollIntoView({ block: 'nearest' }), 300);
  });
  tagEditor($('pv-tags'), doc.tags || [], async tags => {
    const r = await api(`documents/${doc.id}/tags`, { method: 'PUT', body: JSON.stringify({ tags }) });
    doc.tags = r.tags;
    State.items.filter(x => x.sha256 === doc.sha256).forEach(x => { x.tags = r.tags; });
    renderList();
    loadTags();
    return r.tags;
  });
  $('pv-open').href = doc.ext === 'md' ? `#/seite/${doc.id}` : doc.ext === 'pdf' ? `#/pdf/${doc.id}` : url;
  if (doc.ext === 'md' || doc.ext === 'pdf') $('pv-open').removeAttribute('target'); else { $('pv-open').target = '_blank'; $('pv-open').rel = 'noopener'; }
  $('pv-download').href = url + '?download=true';
  paintPin($('pv-pin'), doc);
  $('pv-pin').onclick = () => togglePin(doc);
  const body = $('pv-body');
  body.classList.toggle('preview__body--page', doc.ext === 'md');
  if (doc.ext === 'pdf') body.innerHTML = `<iframe src="${url}#view=FitH" title="${esc(doc.title)}"></iframe>`;
  else if (doc.ext === 'md') showPage(body, doc);
  else body.innerHTML = `<p class="preview__none">${esc(t('pv.none'))}</p>`;
  $('preview').hidden = false;
  $('split-preview').hidden = false;
  renderList();
}

function closePreview() {
  State.selected = null;
  $('preview').hidden = true;
  $('split-preview').hidden = true;
  $('pv-body').innerHTML = '';
  renderList();
}

// --------------------------------------------------------------- status

let statusTimer = null;
async function loadStatus() {
  clearTimeout(statusTimer);
  try {
    const s = await api('status');
    State.status = s;
    paintAskButton();
    paintFristenButton();
    paintAiButtons();
    paintInboxCount(s.inbox);
    if (!$('startpage').hidden) paintHero();
    const time = s.last_scan ? new Date(s.last_scan).toLocaleString(LANG, { dateStyle: 'short', timeStyle: 'short' }) : '–';
    const texts = s.texts && s.texts.done < s.texts.total ? ' · ' + t('status.texts', s.texts) : '';
    $('status').textContent = s.scanning && !s.last_scan
      ? t('status.scanning')
      : `${t('status.docs', { n: s.total })} · ${t('status.scan', { t: time })}${texts} · v${s.version}`;
    if (s.scanning && !s.last_scan) statusTimer = setTimeout(async () => { await loadStatus(); await showApp(); }, 3000);
    else statusTimer = setTimeout(loadStatus, texts ? 15000 : 60000);
  } catch { /* shown elsewhere */ }
}

// -------------------------------------------------------------- settings

const PANES = { allgemein: 'general', konto: 'account', benutzer: 'users', ablage: 'storage', ki: 'ai', sicherheit: 'security',
  verbindungen: 'connections', api: 'connections', system: 'system', ueber: 'about' };
const ADMIN_PANES = new Set(['users', 'storage', 'ai', 'security', 'connections', 'system']);

function route() {
  if (!State.me) return;
  const m = location.hash.match(/^#\/einstellungen(?:\/([a-z]+))?/);
  const page = location.hash.match(/^#\/seite\/([0-9a-z]{6,64})(?:\/(.+))?/);
  if (Edit.on) {
    if (page && page[1] === Edit.doc.id) return;          // still on the page being edited
    if (Edit.dirty() && !confirm(t('ed.discard'))) { location.hash = '#/seite/' + Edit.doc.id; return; }
    endEdit();
  }
  const inSettings = !!m;
  const start = /^#\/start/.test(location.hash);
  const trash = /^#\/papierkorb/.test(location.hash);
  const fr = location.hash.match(/^#\/fristen(?:\/([a-z]+))?/);
  const inbox = /^#\/eingang/.test(location.hash);
  const pdf = location.hash.match(/^#\/pdf\/([0-9a-z]{6,64})(?:\/(\d+))?/);
  const link = location.hash.match(/^#\/dokument\/([0-9a-z]{6,64})(?:\/(\d+))?/);
  if (link) { openLink(link[1], link[2]); return; }
  $('settings').hidden = !inSettings;
  $('pagepage').hidden = !page;
  $('startpage').hidden = !start;
  $('trashpage').hidden = !trash;
  $('fristenpage').hidden = !fr;
  $('btn-fristen').classList.toggle('is-active', !!fr);
  $('inboxpage').hidden = !inbox;
  $('pdfpage').hidden = !pdf;
  if (!pdf) closeReader();
  const other = inSettings || !!page || start || trash || inbox || !!pdf || !!fr;
  $('archive-toolbar').hidden = other;
  $('archive-layout').hidden = other;
  if (page) { openPageView(page[1], page[2] ? safeDecode(page[2]) : ''); return; }
  if (start) { loadStart(); return; }
  if (trash) { loadTrash(); return; }
  if (fr) { openFristen(fr[1] || 'fristen'); return; }
  if (inbox) { loadInbox(); return; }
  if (pdf) { openReader(pdf[1], pdf[2] ? Number(pdf[2]) : 0); return; }
  if (!inSettings) return;
  let pane = PANES[m && m[1]] || 'general';
  if (ADMIN_PANES.has(pane) && !State.me.is_admin) pane = 'general';
  $('acc-who').textContent = t('acc.who', { name: State.me.display_name || State.me.name });
  showPane(pane);
}

function showPane(pane) {
  document.querySelectorAll('.set-link').forEach(a => a.classList.toggle('is-active', a.dataset.pane === pane));
  document.querySelectorAll('.set-pane').forEach(p => { p.hidden = p.dataset.pane !== pane; });
  if (pane !== 'users') $('usr-form').hidden = true;
  if (pane === 'users') loadUsers();
  if (pane === 'account') loadAccountSecurity();
  if (pane === 'security') loadSecurity();
  if (pane === 'general') $('set-theme').value = theme;
  if (pane === 'connections') { loadApiKey(); loadMcp(); loadVikunja(); loadOrdnung(); }
  if (pane === 'ai') loadAI();
  if (pane === 'about') loadAbout();
  if (pane === 'storage') loadStorage();
  if (pane === 'system') loadSystem();
  syncNeeds();
}

// ---- settings that save themselves (like CutStock): a change saves the whole form; text fields
// fire "change" only when they are left, so nothing half-typed goes out. Buttons stay for actions.
function initAutosave() {
  document.querySelectorAll('form[data-autosave]').forEach(form => {
    // several changes in quick succession (a picked folder, a ticked box) go out as one save
    const run = debounce(() => form.requestSubmit(), 250);
    form.addEventListener('change', ev => {
      const el = ev.target;
      if (el.closest('[data-nosave]') || el.hasAttribute('data-nosave')) return;
      syncNeeds();
      const q = el.dataset.confirm;
      if (q && el.value.trim() !== (el.dataset.saved ?? el.defaultValue) && !confirm(t(q, { path: el.value.trim() || '–' }))) {
        el.value = el.dataset.saved ?? el.defaultValue;
        return;
      }
      if (q) el.dataset.saved = el.value.trim();
      run();
    });
    // Enter in a text field saves as well, but must not submit twice
    form.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' && ev.target.matches('input:not([type=checkbox])')) { ev.preventDefault(); ev.target.blur(); }
    });
  });
}

// rows that depend on a switch are greyed out while it is off
function syncNeeds() {
  document.querySelectorAll('#settings [data-needs]').forEach(row => {
    const sw = $(row.dataset.needs);
    row.classList.toggle('is-disabled', !!sw && !sw.checked);
  });
}

async function loadAbout() {
  const s = await api('status');
  $('about-version').textContent = s.version;
  $('about-manual').href = LANG === 'de' ? 'https://worldgate.de/wissen/handbuch/' : 'https://worldgate.de/en/wissen-en/manual/';
  if (State.me.is_admin) showUpdateCard(await loadUpdate());
}

function setMsg(el, text, ok) {
  el.textContent = text;
  el.className = 'form-msg ' + (ok ? 'is-ok' : 'is-error');
}

let users = [];
let editing = null;   // null = new user, else name

async function loadUsers() {
  users = await api('users');
  const rows = $('usr-rows');
  rows.innerHTML = '';
  for (const u of users) {
    const tr = document.createElement('tr');
    tr.className = 'fd-table__row';
    const areas = u.is_admin ? t('usr.all')
      : (Object.entries(u.areas).map(([a, p]) => `${areaLabel(a)} (${t('perm.' + p)})`).join(', ') || t('usr.none'));
    tr.innerHTML =
      `<td class="fd-table__cell"><div class="doc-title">${esc(u.display_name || u.name)}</div><div class="doc-folder">${esc(u.name)}</div></td>` +
      `<td class="fd-table__cell"><span class="role-badge">${t(u.is_admin ? 'usr.adminrole' : 'usr.userrole')}</span></td>` +
      `<td class="fd-table__cell">${esc(areas)}</td>` +
      `<td class="fd-table__cell"><span class="mfa-badge${u.totp ? '' : ' is-off'}">${t(u.totp ? 'usr.mfa.on' : 'usr.mfa.off')}</span>${u.oidc ? ` <span class="mfa-badge">${t('usr.oidc')}</span>` : ''}</td>` +
      `<td class="fd-table__cell usr-actions">` +
      `<button class="fd-button fd-button--transparent" data-act="edit">${t('btn.edit')}</button>` +
      (u.name === State.me.name ? '' : `<button class="fd-button fd-button--transparent fd-button--negative" data-act="del">${t('btn.delete')}</button>`) +
      `</td>`;
    tr.querySelector('[data-act="edit"]').addEventListener('click', () => editUser(u));
    tr.querySelector('[data-act="del"]')?.addEventListener('click', () => deleteUser(u));
    rows.appendChild(tr);
  }
}

function editUser(u) {
  editing = u ? u.name : null;
  const form = $('usr-form');
  form.hidden = false;
  $('usr-msg').textContent = '';
  $('usr-form-title').textContent = u ? t('usr.edit', { name: u.name }) : t('usr.new');
  $('usr-name').value = u ? u.name : '';
  $('usr-name').disabled = !!u;
  $('usr-display').value = u ? u.display_name : '';
  $('usr-pass').value = '';
  $('usr-pass').required = !u;
  $('usr-pass').placeholder = u ? t('usr.pass.keep') : '';
  $('usr-admin').checked = u ? u.is_admin : false;
  $('usr-signout').checked = false;
  $('usr-reset-totp').checked = false;
  document.querySelectorAll('.usr-existing').forEach(el => { el.hidden = !u; });
  document.querySelectorAll('.usr-mfa-reset').forEach(el => { el.hidden = !(u && u.totp); });
  const box = $('usr-areas');
  box.innerHTML = '';
  for (const area of State.areas) {
    const label = document.createElement('span');
    label.innerHTML = `<span class="area-dot" style="--dot:${areaColor(area.name)}"></span> ${esc(areaLabel(area.name))}`;
    const select = document.createElement('select');
    select.dataset.area = area.name;
    for (const p of ['none', 'read', 'write']) {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = t('perm.' + p);
      select.appendChild(opt);
    }
    select.value = (u && u.areas[area.name]) || 'none';
    box.append(label, select);
  }
  syncAdminAreas();
  (u ? $('usr-display') : $('usr-name')).focus();
}

function syncAdminAreas() {
  const admin = $('usr-admin').checked;
  $('usr-areas').querySelectorAll('select').forEach(s => { s.disabled = admin; });
}

async function saveUser(ev) {
  ev.preventDefault();
  const areas = {};
  $('usr-areas').querySelectorAll('select').forEach(s => { if (s.value !== 'none') areas[s.dataset.area] = s.value; });
  const body = {
    display_name: $('usr-display').value,
    is_admin: $('usr-admin').checked,
    areas,
  };
  if ($('usr-pass').value) body.password = $('usr-pass').value;
  try {
    if (editing) {
      if ($('usr-signout').checked) body.sign_out = true;
      if ($('usr-reset-totp').checked) body.reset_totp = true;
      await api('users/' + encodeURIComponent(editing), { method: 'PATCH', body: JSON.stringify(body) });
    } else {
      body.name = $('usr-name').value.trim().toLowerCase();
      await api('users', { method: 'POST', body: JSON.stringify(body) });
    }
    $('usr-form').hidden = true;
    await loadUsers();
  } catch (e) {
    setMsg($('usr-msg'), errText(e), false);
  }
}

async function deleteUser(u) {
  if (!confirm(t('usr.delete.q', { name: u.name }))) return;
  try {
    await api('users/' + encodeURIComponent(u.name), { method: 'DELETE' });
    await loadUsers();
  } catch (e) {
    alert(errText(e));
  }
}

// ------------------------------------------------- second factor, devices

const fmtTime = ts => new Date(ts * 1000).toLocaleString(LANG, { dateStyle: 'short', timeStyle: 'short' });

function mfaView(mode) {
  // mode: 'off' | 'setup' | 'codes' | 'on'
  $('mfa-start').hidden = mode !== 'off';
  $('mfa-setup').hidden = mode !== 'setup';
  $('mfa-codes').hidden = mode !== 'codes';
  $('mfa-on').hidden = mode !== 'on';
  document.querySelectorAll('#mfa-card .form-msg').forEach(el => { el.textContent = ''; });
}

async function loadAccountSecurity() {
  if (State.me.name === 'api') { $('mfa-card').hidden = true; return; }
  if (!$('mfa-codes').hidden || !$('mfa-setup').hidden) { loadSessions(); return; }   // mid-setup: keep it
  State.me = await api('me');
  $('mfa-state').textContent = State.me.totp
    ? t('mfa.state.on', { n: State.me.recovery_left }) : t('mfa.state.off');
  mfaView(State.me.totp ? 'on' : 'off');
  loadSessions();
}

async function loadSessions() {
  const list = await api('me/sessions');
  const rows = $('ses-rows');
  rows.innerHTML = '';
  for (const s of list) {
    const tr = document.createElement('tr');
    tr.className = 'fd-table__row';
    const where = [s.external ? t('ses.out') : t('ses.in'), s.ip, s.mfa ? t('ses.mfa') : ''].filter(Boolean).join(' · ');
    tr.innerHTML =
      `<td class="fd-table__cell"><div class="doc-title">${esc(s.device)}${s.current ? ` <span class="mfa-badge">${t('ses.this')}</span>` : ''}</div>` +
      `<div class="doc-folder">${esc(where)}</div></td>` +
      `<td class="fd-table__cell"><div class="doc-folder">${esc(t('ses.seen', { time: fmtTime(s.last_seen) }))}</div>` +
      `<div class="doc-folder">${esc(t('ses.since', { time: fmtTime(s.created) }))}</div></td>` +
      `<td class="fd-table__cell ses-act">` +
      (s.current ? '' : `<button class="fd-button fd-button--transparent" type="button">${t('ses.end')}</button>`) + `</td>`;
    tr.title = s.agent;
    tr.querySelector('button')?.addEventListener('click', async () => {
      await api('me/sessions/' + encodeURIComponent(s.id), { method: 'DELETE' });
      loadSessions();
    });
    rows.appendChild(tr);
  }
  $('ses-others').hidden = list.length < 2;
}

function showRecoveryCodes(codes) {
  $('mfa-code-list').textContent = codes.join('\n');
  mfaView('codes');
}

function initAccountSecurity() {
  $('mfa-start').addEventListener('submit', async ev => {
    ev.preventDefault();
    try {
      const r = await api('me/totp/setup', { method: 'POST', body: JSON.stringify({ password: $('mfa-pass').value }) });
      $('mfa-pass').value = '';
      $('mfa-qr').src = r.qr;
      $('mfa-secret').textContent = r.secret;
      mfaView('setup');
      $('mfa-code').value = '';
      $('mfa-code').focus();
    } catch (e) { setMsg($('mfa-msg-start'), errText(e), false); }
  });
  $('mfa-abort').addEventListener('click', () => { mfaView('off'); });
  $('mfa-confirm').addEventListener('submit', async ev => {
    ev.preventDefault();
    try {
      const r = await api('me/totp/enable', { method: 'POST', body: JSON.stringify({ code: $('mfa-code').value }) });
      showRecoveryCodes(r.recovery_codes);
    } catch (e) { setMsg($('mfa-msg-confirm'), errText(e), false); }
  });
  $('mfa-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('mfa-code-list').textContent); toast(esc(t('mfa.copied')), null, 2500); }
    catch { /* select-all on the list still works */ }
  });
  $('mfa-done').addEventListener('click', () => { $('mfa-codes').hidden = true; loadAccountSecurity(); });
  $('mfa-renew').addEventListener('submit', async ev => {
    ev.preventDefault();
    try {
      const r = await api('me/totp/recovery', { method: 'POST', body: JSON.stringify({ code: $('mfa-renew-code').value }) });
      $('mfa-renew-code').value = '';
      showRecoveryCodes(r.recovery_codes);
    } catch (e) { setMsg($('mfa-msg-renew'), errText(e), false); }
  });
  $('mfa-off-form').addEventListener('submit', async ev => {
    ev.preventDefault();
    if (!confirm(t('mfa.off.q'))) return;
    try {
      await api('me/totp/disable', { method: 'POST',
        body: JSON.stringify({ password: $('mfa-off-pass').value, code: $('mfa-off-code').value }) });
      $('mfa-off-pass').value = ''; $('mfa-off-code').value = '';
      toast(esc(t('mfa.off.ok')), null, 4000);
      loadAccountSecurity();
    } catch (e) { setMsg($('mfa-msg-off'), errText(e), false); }
  });
  $('ses-others').addEventListener('click', async () => {
    const r = await api('me/sessions/others', { method: 'POST' });
    toast(esc(t('ses.ended', { n: r.signed_out })), null, 4000);
    loadSessions();
  });
}

// ---------------------------------------------------------------- security

let security = null;

async function loadSecurity() {
  security = await api('security');
  $('sec-where').textContent = t(State.me.external ? 'sec.where.out' : 'sec.where.in');
  $('sec-nets').value = security.internal_networks;
  $('sec-nets').placeholder = security.networks_default;
  $('sec-nets-here').textContent = t('sec.nets.here', { ip: security.client_ip, where: t(State.me.external ? 'sec.nets.out' : 'sec.nets.in') });
  $('sec-ext').checked = security.require_2fa_external;
  $('sec-int').checked = security.require_2fa_internal;
  $('sec-url').value = security.ntfy_url;
  $('sec-token').value = '';
  $('sec-token').placeholder = security.has_ntfy_token ? t('sec.token.set') : 'tk_…';
  $('sec-clear-token').hidden = !security.has_ntfy_token;
  $('sec-n-ext').checked = security.notify_external_login;
  $('sec-n-lock').checked = security.notify_lockout;
  $('sec-n-2fa').checked = security.notify_2fa_changes;
  $('oidc-on').checked = security.oidc_enabled;
  $('oidc-issuer').value = security.oidc_issuer;
  $('oidc-client').value = security.oidc_client_id;
  $('oidc-secret').value = '';
  $('oidc-secret').placeholder = security.has_oidc_secret ? t('sec.token.set') : '';
  $('oidc-clear-secret').hidden = !security.has_oidc_secret;
  $('oidc-callback').value = security.oidc_callback;
  $('oidc-name').value = security.oidc_name;
  $('oidc-create').checked = security.oidc_auto_create;
  $('oidc-linked').textContent = security.oidc_linked.length
    ? t('oidc.linked', { names: security.oidc_linked.join(', ') }) : t('oidc.linked.none');
  $('oidc-msg').textContent = '';
  const without = security.without_2fa;
  $('sec-without').hidden = !without.length;
  $('sec-without').textContent = t('sec.without', { names: without.join(', ') });
  $('sec-msg').textContent = '';
}

async function saveSecurity(extra = {}) {
  const body = {
    internal_networks: $('sec-nets').value.trim(),
    require_2fa_external: $('sec-ext').checked,
    require_2fa_internal: $('sec-int').checked,
    ntfy_url: $('sec-url').value.trim(),
    notify_external_login: $('sec-n-ext').checked,
    notify_lockout: $('sec-n-lock').checked,
    notify_2fa_changes: $('sec-n-2fa').checked,
    oidc_enabled: $('oidc-on').checked,
    oidc_issuer: $('oidc-issuer').value.trim(),
    oidc_client_id: $('oidc-client').value.trim(),
    oidc_name: $('oidc-name').value.trim() || 'Pocket ID',
    oidc_auto_create: $('oidc-create').checked,
    ...extra,
  };
  if ($('sec-token').value.trim()) body.ntfy_token = $('sec-token').value.trim();
  if ($('oidc-secret').value.trim()) body.oidc_client_secret = $('oidc-secret').value.trim();
  await api('security', { method: 'PUT', body: JSON.stringify(body) });
  await loadSecurity();
}

function initSecurity() {
  $('sec-form').addEventListener('submit', async ev => {
    ev.preventDefault();
    try { await saveSecurity(); setMsg($('sec-msg'), t('sec.saved'), true); }
    catch (e) {
      // say it where it happened; a refused switch goes back to how it is saved
      const box = /provider/.test(e.message) ? $('oidc-msg') : $('sec-msg');
      if (/provider/.test(e.message)) $('oidc-on').checked = security.oidc_enabled;
      setMsg(box, errText(e), false);
    }
  });
  $('sec-clear-token').addEventListener('click', async () => {
    try { await saveSecurity({ clear_ntfy_token: true }); } catch (e) { setMsg($('sec-msg'), errText(e), false); }
  });
  $('oidc-clear-secret').addEventListener('click', async () => {
    try { await saveSecurity({ clear_oidc_secret: true, oidc_enabled: false }); } catch (e) { setMsg($('oidc-msg'), errText(e), false); }
  });
  $('oidc-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('oidc-callback').value); setMsg($('oidc-msg'), t('oidc.copied'), true); }
    catch { $('oidc-callback').select(); }
  });
  $('oidc-test').addEventListener('click', async () => {
    try {
      const r = await api('security/oidc/test', { method: 'POST' });
      setMsg($('oidc-msg'), t('oidc.test.ok', { issuer: r.issuer }), true);
    } catch (e) { setMsg($('oidc-msg'), errText(e), false); }
  });
  $('sec-test').addEventListener('click', async () => {
    try {
      await saveSecurity();
      await api('security/test', { method: 'POST' });
      setMsg($('sec-msg'), t('sec.test.ok'), true);
    } catch (e) { setMsg($('sec-msg'), errText(e), false); }
  });
}

function showFreshKey(name, token) {
  $('api-fresh').hidden = !token;
  $('api-key').value = token || '';
  $('api-example').textContent = `curl -H "Authorization: Bearer ${token || '…'}" \\\n     "${location.origin}/api/documents?q=entkalken&limit=5"`;
  if (token) $('api-key').select();
}

const shortTime = iso => iso ? new Date(iso).toLocaleString(LANG, { dateStyle: 'short', timeStyle: 'short' }) : '–';

async function loadApiKey() {
  $('api-guide').href = 'api/docs';
  showFreshKey('', '');
  $('api-msg').textContent = '';
  const keys = await api('security/api-keys');
  $('api-none').hidden = keys.length > 0;
  const rows = $('api-rows');
  rows.innerHTML = '';
  for (const k of keys) {
    const tr = document.createElement('tr');
    tr.className = 'fd-table__row';
    tr.innerHTML =
      `<td class="fd-table__cell"><b>${esc(k.name)}</b> <span class="field-hint">…${esc(k.hint)}</span></td>` +
      `<td class="fd-table__cell"><select class="fd-input api-right-sel">` +
      `<option value="write"${k.right === 'write' ? ' selected' : ''}>${esc(t('api.right.write'))}</option>` +
      `<option value="read"${k.right === 'read' ? ' selected' : ''}>${esc(t('api.right.read'))}</option></select></td>` +
      `<td class="fd-table__cell">${esc(shortTime(k.made))}</td>` +
      `<td class="fd-table__cell">${esc(k.last ? shortTime(k.last) : t('api.never'))}</td>` +
      `<td class="fd-table__cell api-actions"><button type="button" class="fd-button fd-button--transparent" data-k="renew">${esc(t('api.renew'))}</button>` +
      `<button type="button" class="fd-button fd-button--transparent fd-button--negative" data-k="del">${esc(t('api.del'))}</button></td>`;
    tr.querySelector('.api-right-sel').addEventListener('change', async ev => {
      try {
        await api('security/api-keys/' + k.id, { method: 'PATCH', body: JSON.stringify({ right: ev.target.value }) });
        setMsg($('api-msg'), t('api.saved', { name: k.name }), true);
      } catch (e) { setMsg($('api-msg'), errText(e), false); }
    });
    tr.querySelector('[data-k="renew"]').addEventListener('click', async () => {
      if (!confirm(t('api.renew.q', { name: k.name }))) return;
      const r = await api(`security/api-keys/${k.id}/renew`, { method: 'POST' });
      await loadApiKey();
      showFreshKey(r.name, r.token);
    });
    tr.querySelector('[data-k="del"]').addEventListener('click', async () => {
      if (!confirm(t('api.del.q2', { name: k.name }))) return;
      await api('security/api-keys/' + k.id, { method: 'DELETE' });
      loadApiKey();
    });
    rows.appendChild(tr);
  }
}

function initApiKey() {
  $('api-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('api-key').value); toast(esc(t('api.copied')), null, 2500); }
    catch { $('api-key').select(); }
  });
  const add = async () => {
    const name = $('api-name').value.trim();
    if (!name) { $('api-name').focus(); return; }
    try {
      const r = await api('security/api-keys', { method: 'POST', body: JSON.stringify({ name, right: $('api-right').value }) });
      $('api-name').value = '';
      await loadApiKey();
      showFreshKey(r.name, r.token);
    } catch (e) { setMsg($('api-msg'), errText(e), false); }
  };
  $('api-add').addEventListener('click', add);
  $('api-name').addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); add(); } });
}

async function loadSystem() {
  const s = await api('status');
  const time = s.last_scan ? new Date(s.last_scan).toLocaleString(LANG) : '–';
  const rows = [
    ['sys.version', s.version],
    ['sys.mode', t(s.readonly ? 'sys.readonly' : 'sys.writable')],
    ['sys.docs', s.total],
    ['sys.scan', `${time} (${s.last_scan_seconds ?? '–'} s)`],
    ['sys.texts', `${s.texts.done} / ${s.texts.total}`],
    ['sys.ocrstate', t(s.ocr ? 'sys.on' : 'sys.off')],
    ['sys.ocr', s.texts.ocr_pages],
    ['sys.errors', s.texts.errors],
  ];
  $('sys-info').innerHTML = rows.map(([k, v]) => `<dt>${esc(t(k))}</dt><dd>${esc(v)}</dd>`).join('');
  loadTextErrors();
  if (State.me.is_admin) showSystemSettings(await api('system/settings'));
}

// --------------------------------------------------------------- update check (version.worldgate.de)

function updDate(d) { return d ? new Date(d + 'T12:00').toLocaleDateString(LANG) : '–'; }

async function loadUpdate() {
  const btn = $('btn-update');
  btn.hidden = true;
  if (!State.me.is_admin) return null;
  let u;
  try { u = await api('update'); } catch { return null; }
  if (u.on && u.newer) {
    btn.textContent = t('upd.btn', { v: u.latest });
    btn.hidden = false;
    btn.onclick = () => openUpdateDialog(u);
  }
  return u;
}

function openUpdateDialog(u) {
  $('upd-dlg-title').textContent = t('upd.title', { v: u.latest });
  $('upd-dlg-intro').textContent = t('upd.intro', { cur: u.installed });
  $('upd-dlg-notes').textContent = u.notes || '–';
  const link = $('upd-dlg-link');
  link.hidden = !u.url;
  link.href = u.url || '#';
  $('upd-dlg').showModal();
}

function showUpdateCard(u) {
  if (!u) return;
  $('upd-on').checked = u.on;
  $('upd-on').disabled = u.locked;
  $('upd-check').disabled = !u.on;
  let state;
  if (u.locked) state = t('upd.f.locked');
  else if (!u.on) state = t('upd.state.off', { cur: u.installed });
  else if (u.newer) state = t('upd.state.new', { v: u.latest, cur: u.installed });
  else if (u.error) state = t('upd.state.err', { d: updDate(u.checked) });
  else if (u.checked) state = t('upd.state.ok', { cur: u.installed, d: updDate(u.checked) });
  else state = t('upd.state.never', { cur: u.installed });
  $('upd-state').textContent = state;
}

function bindUpdate() {
  $('upd-dlg-close').addEventListener('click', () => $('upd-dlg').close());
  $('upd-on').addEventListener('change', async () => {
    try {
      showUpdateCard(await api('update', { method: 'PUT', body: JSON.stringify({ on: $('upd-on').checked }) }));
      setMsg($('upd-msg'), t('sec.saved'), true);
      loadUpdate();
    } catch (e) { setMsg($('upd-msg'), errText(e), false); }
  });
  $('upd-check').addEventListener('click', async () => {
    try {
      showUpdateCard(await api('update/check', { method: 'POST' }));
      setMsg($('upd-msg'), t('upd.checked'), true);
      loadUpdate();
    } catch (e) { setMsg($('upd-msg'), errText(e), false); }
  });
}

function showSystemSettings(c) {
  $('sys-ocr').checked = c.ocr;
  $('sys-lang').value = c.ocr_lang;
  $('sys-pages').value = c.ocr_max_pages;
  $('sys-rescan-min').value = c.rescan_minutes;
  $('sys-workers').value = c.text_workers;
  $('sys-lang-hint').textContent = c.languages.length ? t('sys.f.langs', { list: c.languages.join(', ') }) : t('sys.f.nolangs');
  $('sys-workers-hint').textContent = t('sys.f.cpus', { n: c.cpus });
  $('sys-defaults').onclick = () => { showSystemSettings({ ...c, ...c.defaults }); $('sys-form').requestSubmit(); };
}

async function saveSystemSettings(ev) {
  ev.preventDefault();
  try {
    showSystemSettings(await api('system/settings', { method: 'PUT', body: JSON.stringify({
      ocr: $('sys-ocr').checked,
      ocr_lang: $('sys-lang').value.trim(),
      ocr_max_pages: Number($('sys-pages').value),
      rescan_minutes: Number($('sys-rescan-min').value),
      text_workers: Number($('sys-workers').value),
    }) }));
    setMsg($('sys-msg'), t('sec.saved'), true);
  } catch (e) { setMsg($('sys-msg'), errText(e), false); }
}

async function loadTextErrors() {
  const box = $('sys-errors');
  let items = [];
  try { items = (await api('text-errors')).items; } catch { /* keep empty */ }
  box.hidden = !items.length;
  if (!items.length) return;
  $('sys-err-list').innerHTML = items.map(d =>
    `<li><a href="#" data-id="${esc(d.id)}">${esc(d.title)}</a> <span class="doc-folder">${esc(areaLabel(d.area))} · ${esc(d.folder || t('tree.root'))}</span>` +
    `<div class="sys-err-why">${esc(t('sys.err.' + d.reason))}</div></li>`).join('');
  $('sys-err-list').querySelectorAll('a[data-id]').forEach(a => a.addEventListener('click', async ev => {
    ev.preventDefault();
    location.hash = '#/';
    openPreview(await api('documents/' + a.dataset.id));
  }));
  $('sys-err-retry').hidden = !State.me.is_admin;
}

// --------------------------------------------------------------- storage

let storage = null;

function statusHtml(s, files) {
  if (!s || !s.readable) return `<span class="status-bad">✕ ${esc(t('st.missing'))}</span>`;
  const base = s.writable ? `<span class="status-ok">✓ ${esc(t('st.ok.rw'))}</span>` : `<span class="status-warn">● ${esc(t('st.ok.ro'))}</span>`;
  return files == null ? base : `${base} · ${esc(t('st.files', { n: files }))}`;
}

async function loadStorage() {
  storage = await api('storage');
  $('st-archive').value = $('st-archive').dataset.saved = storage.archive_path;
  $('st-archive-status').innerHTML = statusHtml(storage.archive);
  $('st-trash-days').value = storage.trash_days ?? 30;
  $('st-msg').textContent = '';
  renderAreaLabels();
}

function renderAreaLabels() {
  const box = $('st-areas');
  box.innerHTML = '';
  for (const area of State.areas.filter(a => a.name)) {
    const label = document.createElement('label');
    label.className = 'fd-form-label';
    label.innerHTML = `<span class="area-dot" style="--dot:${areaColor(area.name)}"></span> ${esc(area.name)}`;
    const input = document.createElement('input');
    input.className = 'fd-input';
    input.dataset.area = area.name;
    input.value = storage.area_labels[area.name] || '';
    input.placeholder = area.label;
    const cell = document.createElement('div');
    cell.className = 'inline';
    cell.appendChild(input);
    if (!area.count) {                      // an empty area may go again
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'fd-button fd-button--transparent';
      del.textContent = '✕';
      del.title = t('st.area.del');
      del.addEventListener('click', async () => {
        if (!confirm(t('st.area.del.q', { name: area.label || area.name }))) return;
        try {
          await api('areas/' + encodeURIComponent(area.name), { method: 'DELETE' });
          State.areas = await api('areas'); renderChips(); renderAreaLabels();
        } catch (e) { toast(esc(errText(e))); }
      });
      cell.appendChild(del);
    }
    box.append(label, cell);
  }
}

async function saveStorage(ev) {
  ev.preventDefault();
  try {
    storage = await api('storage', { method: 'PUT', body: JSON.stringify({
      archive_path: $('st-archive').value.trim(),
      area_labels: Object.fromEntries([...$('st-areas').querySelectorAll('input')].map(i => [i.dataset.area, i.value.trim()])),
      trash_days: Math.max(0, parseInt($('st-trash-days').value || '0', 10)),
    }) });
    State.areas = await api('areas');
    renderChips();
    renderTree();
    renderList();
    $('st-archive-status').innerHTML = statusHtml(storage.archive);
    setMsg($('st-msg'), t('st.saved'), true);
    loadStatus();
  } catch (e) {
    setMsg($('st-msg'), errText(e), false);
  }
}

// inline folder picker: lists the container's mounted folders, then their subfolders
async function showPicker(inputId) {
  const picker = document.querySelector(`.picker[data-for="${inputId}"]`);
  if (!picker.hidden) { picker.hidden = true; return; }
  picker.hidden = false;
  const input = $(inputId);
  const render = async path => {
    let html;
    if (!path) {
      const roots = await api('fs/roots');
      html = `<div class="picker-bar"><span class="picker-path">${esc(t('st.roots'))}</span></div><div class="picker-list">` +
        roots.map(r => `<button type="button" class="picker-item" data-go="${esc(r.path)}">📁 ${esc(r.path)}</button>`).join('') + '</div>';
    } else {
      let d;
      try { d = await api('fs/list?path=' + encodeURIComponent(path)); } catch { return render(''); }
      html = `<div class="picker-bar"><span class="picker-path" title="${esc(d.path)}">${esc(d.path)}</span>` +
        `<button type="button" class="fd-button fd-button--emphasized" data-choose="${esc(d.path)}">${esc(t('st.choose'))}</button></div>` +
        `<div class="picker-list"><button type="button" class="picker-item" data-go="${esc(d.parent || '')}">↑ ${esc(t('st.up'))}</button>` +
        (d.dirs.length ? d.dirs.map(n => `<button type="button" class="picker-item" data-go="${esc(d.path.replace(/\/$/, '') + '/' + n)}">📁 ${esc(n)}</button>`).join('')
          : `<div class="picker-empty">${esc(t('st.nodirs'))}</div>`) + '</div>';
    }
    picker.innerHTML = html;
    picker.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => render(b.dataset.go)));
    picker.querySelector('[data-choose]')?.addEventListener('click', ev => {
      input.value = ev.currentTarget.dataset.choose;
      picker.hidden = true;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  };
  render(input.value.trim());
}

// -------------------------------------------------------------------- AI

let aiConfig = null;

// the switch for the MCP endpoint (the AI provider settings further down are parked)
async function loadMcp() {
  $('mcp-msg').textContent = '';
  $('mcp-url').textContent = new URL('api/mcp', location.href.split('#')[0]).href;
  try { $('mcp-on').checked = (await api('system/settings')).mcp; } catch (e) { setMsg($('mcp-msg'), errText(e), false); }
}

async function saveMcp() {
  const on = $('mcp-on').checked;
  try {
    const saved = await api('system/settings', { method: 'PUT', body: JSON.stringify({ mcp: on }) });
    $('mcp-on').checked = saved.mcp;
    setMsg($('mcp-msg'), t(saved.mcp ? 'mcp.saved.on' : 'mcp.saved.off'), true);
  } catch (e) {
    $('mcp-on').checked = !on;
    setMsg($('mcp-msg'), errText(e), false);
  }
}

async function loadAI() {
  aiConfig = await api('ai');
  $('ai-enabled').checked = aiConfig.enabled;
  $('ai-provider').value = aiConfig.provider;
  $('ai-baseurl').value = aiConfig.base_url;
  fillModels(aiConfig.models.map(m => ({ ...m })), aiConfig.model);
  loadModels();
  $('ai-limit').value = aiConfig.monthly_limit_usd;
  $('ai-inbox-auto').checked = !!aiConfig.inbox_auto;
  $('ai-key').value = '';
  $('ai-msg').textContent = '';
  const box = $('ai-exclude');
  box.innerHTML = '';
  for (const area of State.areas) {
    const label = document.createElement('label');
    label.className = 'check';
    label.innerHTML = `<input type="checkbox" value="${esc(area.name)}"${aiConfig.excluded_areas.includes(area.name) ? ' checked' : ''}> ` +
      `<span class="area-dot" style="--dot:${areaColor(area.name)}"></span> ${esc(areaLabel(area.name))}`;
    box.appendChild(label);
  }
  syncAIForm();
}

function syncAIForm() {
  if (!aiConfig) return;
  const openai = $('ai-provider').value !== 'anthropic';
  document.querySelectorAll('.ai-openai-only').forEach(el => { el.hidden = !openai; });
  $('ai-key').placeholder = aiConfig.key_set ? t('ai.key.set', { hint: aiConfig.key_hint })
    : (openai ? t('ai.key.local') : t('ai.key.none'));
  $('ai-clear-key').hidden = !aiConfig.key_set;
  const price = aiConfig.prices[currentModel()];
  $('ai-price').textContent = price && !openai ? t('ai.price', price) : t('ai.price.none');
  const u = aiConfig.month_usage;
  $('ai-usage').textContent = t('ai.usage', { month: aiConfig.month, cost: (u.cost || 0).toFixed(2), calls: u.calls || 0 });
}

const OTHER = '__other__';

function fillModels(models, current) {
  const sel = $('ai-model-select');
  const list = models.slice();
  if (current && !list.some(m => m.id === current)) list.unshift({ id: current, label: current });
  sel.innerHTML = list.map(m => {
    const price = aiConfig.prices[m.id];
    const suffix = m.label !== m.id ? ` – ${m.id}` : '';
    return `<option value="${esc(m.id)}">${esc(m.label)}${esc(suffix)}${price ? ` (${price.input} / ${price.output} $)` : ''}</option>`;
  }).join('') + `<option value="${OTHER}">${esc(t('ai.other'))}</option>`;
  sel.value = current && list.length ? current : (list[0] ? list[0].id : OTHER);
  $('ai-model').hidden = sel.value !== OTHER;
}

let modelsToken = 0;
async function loadModels() {
  const token = ++modelsToken;
  $('ai-models-note').textContent = t('ai.models.loading');
  try {
    const res = await api('ai/models');
    if (token !== modelsToken) return;
    const keep = currentModel() || aiConfig.model;
    if (res.models.length) fillModels(res.models, keep);
    $('ai-models-note').textContent = res.source === 'provider'
      ? t('ai.models.live', { n: res.models.length })
      : t('ai.models.builtin', { reason: errText(new Error(res.error)) });
    syncAIForm();
  } catch (e) {
    $('ai-models-note').textContent = errText(e);
  }
}

function currentModel() {
  const sel = $('ai-model-select');
  return sel.value === OTHER ? $('ai-model').value.trim() : sel.value;
}

function aiPayload() {
  const body = {
    enabled: $('ai-enabled').checked,
    provider: $('ai-provider').value,
    base_url: $('ai-baseurl').value.trim(),
    model: currentModel(),
    monthly_limit_usd: Number($('ai-limit').value || 0),
    excluded_areas: [...$('ai-exclude').querySelectorAll('input:checked')].map(i => i.value),
    inbox_auto: $('ai-inbox-auto').checked,
  };
  if ($('ai-key').value.trim()) body.api_key = $('ai-key').value.trim();
  return body;
}

async function saveAI(ev) {
  if (ev) ev.preventDefault();
  try {
    aiConfig = await api('ai', { method: 'PUT', body: JSON.stringify(aiPayload()) });
    const keyChanged = !!$('ai-key').value.trim();
    $('ai-key').value = '';
    syncAIForm();
    setMsg($('ai-msg'), t('ai.saved'), true);
    loadStatus();                              // whether questions can be asked shows in the list at once
    if (keyChanged) loadModels();
    return true;
  } catch (e) {
    setMsg($('ai-msg'), errText(e), false);
    return false;
  }
}

async function testAI() {
  if (!(await saveAI())) return;
  setMsg($('ai-msg'), t('ai.testing'), true);
  try {
    const r = await api('ai/test', { method: 'POST' });
    setMsg($('ai-msg'), t('ai.test.ok', { model: r.model, seconds: r.seconds, text: r.text, cost: r.cost.toFixed(4) }), true);
    aiConfig = await api('ai');
    syncAIForm();
  } catch (e) {
    setMsg($('ai-msg'), errText(e), false);
  }
}

// ----------------------------------------------------------------- wire

function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}

document.addEventListener('DOMContentLoaded', async () => {
  applyI18n();
  applyTheme(theme);
  initLayout();

  $('set-theme').addEventListener('change', () => {
    theme = $('set-theme').value;
    store.set('theme', theme);
    applyTheme(theme);
  });
  $('btn-theme').addEventListener('click', () => {
    theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
    store.set('theme', theme);
    $('set-theme').value = theme;
    applyTheme(theme);
  });

  $('login-form').addEventListener('submit', async ev => {
    ev.preventDefault();
    const error = $('login-error');
    error.hidden = true;
    const body = { username: $('login-user').value.trim(), password: $('login-pass').value };
    const code = $('login-code').value.trim();
    if (!$('login-code-box').hidden && code) body.code = code;
    const res = await fetch('api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      let detail = '';
      try { detail = (await res.json()).detail || ''; } catch { /* keep */ }
      const msg = {
        'code required': 'login.need.code', 'invalid code': 'login.bad.code',
        'second factor required outside': 'login.need.2fa', 'locked': 'login.locked',
      }[detail] || 'login.error';
      if (detail === 'code required' || detail === 'invalid code') {
        $('login-code-box').hidden = false;
        $('login-code').value = '';
        $('login-code').focus();
      }
      error.textContent = t(msg, { s: res.headers.get('Retry-After') || '60' });
      error.hidden = false;
      return;
    }
    $('login-pass').value = '';
    $('login-code').value = '';
    $('login-code-box').hidden = true;
    showApp();
  });

  $('setup-form').addEventListener('submit', async ev => {
    ev.preventDefault();
    const error = $('setup-error');
    error.hidden = true;
    if ($('setup-pass').value !== $('setup-pass2').value) {
      error.textContent = t('setup.mismatch');
      error.hidden = false;
      return;
    }
    const res = await fetch('api/setup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: $('setup-user').value.trim(), display_name: $('setup-name').value.trim(),
                             password: $('setup-pass').value }),
    });
    if (!res.ok) {
      let detail = '';
      try { detail = (await res.json()).detail || ''; } catch { /* keep */ }
      error.textContent = detail.startsWith('password too short') ? t('setup.short')
        : detail === 'invalid user name' ? t('setup.badname')
        : detail === 'first setup only from the home network' ? t('setup.outside')
        : detail === 'already set up' ? t('setup.done') : detail || t('login.error');
      error.hidden = false;
      if (detail === 'already set up') setTimeout(showLogin, 1500);
      return;
    }
    $('setup-pass').value = $('setup-pass2').value = '';
    showApp();
  });

  $('acc-logout').addEventListener('click', () => $('btn-logout').click());
  $('btn-logout').addEventListener('click', async () => {
    await fetch('api/logout', { method: 'POST' });
    showLogin();
  });

  $('search').addEventListener('input', debounce(ev => {
    State.query = ev.target.value;
    if (State.query.trim() && location.hash !== '#/') location.hash = '#/';   // a search shows its hits in the list
    paintAskButton();
    loadDocs();
  }, 250));
  // Enter in the search field asks the AI – where that is switched on and the text reads like a question
  $('search').addEventListener('keydown', ev => {
    if (ev.key !== 'Enter' || !canAsk(ev.target.value)) return;
    ev.preventDefault();
    State.query = ev.target.value;
    if (location.hash !== '#/') location.hash = '#/';
    askArchive();
  });
  $('btn-ask').addEventListener('click', askArchive);
  $('sh-form').addEventListener('submit', heroSearch);
  $('ask-close').addEventListener('click', closeAsk);

  $('chk-recursive').addEventListener('change', ev => {
    State.recursive = ev.target.checked;
    store.set('recursive', State.recursive);
    loadDocs();
  });

  $('btn-more').addEventListener('click', () => loadDocs(true));
  $('view-switch').querySelectorAll('[data-view]').forEach(b =>
    b.addEventListener('click', () => setShelf(b.dataset.view === 'shelf')));
  $('shelf-sort').addEventListener('change', ev => setShelfSort(ev.target.value));
  window.addEventListener('hashchange', route);
  $('st-form').addEventListener('submit', saveStorage);
  initPicker();
  initTags();
  initInbox();
  initReader();
  initQr();
  initToc();
  $('vk-save').addEventListener('click', saveVikunja);
  $('ord-save').addEventListener('click', saveOrdnung);
  initFristen();
  $('vk-project').addEventListener('change', saveVikunja);
  $('settings').addEventListener('click', ev => {
    const btn = ev.target.closest('[data-pick]');
    if (btn) showPicker(btn.dataset.pick);
  });
  $('ai-form').addEventListener('submit', saveAI);
  $('ai-test').addEventListener('click', testAI);
  $('ai-provider').addEventListener('change', async () => {
    syncAIForm();
    if (await saveAI()) loadModels();
  });
  $('ai-model').addEventListener('input', syncAIForm);
  $('ai-model-select').addEventListener('change', () => {
    $('ai-model').hidden = $('ai-model-select').value !== OTHER;
    if (!$('ai-model').hidden) $('ai-model').focus();
    syncAIForm();
  });
  $('ai-reload-models').addEventListener('click', async () => { if (await saveAI()) loadModels(); });
  $('ai-clear-key').addEventListener('click', async () => {
    aiConfig = await api('ai', { method: 'PUT', body: JSON.stringify({ clear_key: true }) });
    syncAIForm();
  });
  $('usr-new').addEventListener('click', () => editUser(null));
  $('usr-cancel').addEventListener('click', () => { $('usr-form').hidden = true; });
  $('usr-form').addEventListener('submit', saveUser);
  $('usr-admin').addEventListener('change', syncAdminAreas);
  $('sys-form').addEventListener('submit', saveSystemSettings);
  bindUpdate();
  $('sys-rescan').addEventListener('click', async () => {
    await api('rescan', { method: 'POST' });
    $('sys-rescan').textContent = t('sys.rescan.ok');
    setTimeout(() => { $('sys-rescan').textContent = t('sys.rescan'); loadSystem(); }, 4000);
  });
  $('pw-form').addEventListener('submit', async ev => {
    ev.preventDefault();
    try {
      const r = await api('me/password', { method: 'POST', body: JSON.stringify({ old: $('pw-old').value, new: $('pw-new').value }) });
      $('pw-old').value = ''; $('pw-new').value = '';
      setMsg($('pw-msg'), r.signed_out ? t('acc.ok.out', { n: r.signed_out }) : t('acc.ok'), true);
      if (r.signed_out) loadSessions();
    } catch (e) {
      setMsg($('pw-msg'), errText(e), false);
    }
  });
  $('pv-close').addEventListener('click', closePreview);
  $('acc-lang').value = LANG;
  $('acc-lang').addEventListener('change', async () => {
    const language = $('acc-lang').value;
    try { await api('me/prefs', { method: 'PUT', body: JSON.stringify({ language }) }); } catch { /* keep local */ }
    store.set('lang', language);
    location.reload();
  });
  initAccountSecurity();
  initSecurity();
  initAutosave();
  initApiKey();
  initPage();
  $('st-area-add').addEventListener('click', async () => {
    const name = $('st-area-name').value.trim().toLowerCase();
    if (!name) { $('st-area-name').focus(); return; }
    try {
      const r = await api('areas', { method: 'POST', body: JSON.stringify({ name, label: $('st-area-label').value.trim() }) });
      $('st-area-name').value = ''; $('st-area-label').value = '';
      State.areas = await api('areas');
      State.active.add(r.name);
      store.set('areas', [...State.active]);
      storage = await api('storage');
      renderChips(); renderAreaLabels();
      toast(esc(t('st.area.added', { name: r.label })), null, 6000);
    } catch (e) { toast(esc(errText(e))); }
  });
  $('sys-err-retry').addEventListener('click', async () => {
    const r = await api('text-errors/retry', { method: 'POST' });
    toast(esc(t('sys.err.retried', { n: r.retried })), null, 4000);
    setTimeout(loadSystem, 4000);
  });
  $('btn-tree').addEventListener('click', () => $('tree-panel').classList.toggle('is-open'));
  $('tree-expand').addEventListener('click', () => setAllOpen(true));
  $('tree-collapse').addEventListener('click', () => setAllOpen(false));
  $('tree-newfolder').addEventListener('click', () => newFolder(findNode(State.folder) ? State.folder : ''));
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Escape') return;
    if (!$('settings').hidden || !$('pagepage').hidden) location.hash = '#/';
    else if (State.selected) closePreview();
  });

  try {
    await api('me');
    await showApp();
  } catch {
    showLogin();
  }
});


// ------------------------------------------------------------ folder picker
// A large, searchable folder list for inputs with data-picker="<datalist id>" – the browser's
// own datalist popup is tiny (Safari) and cannot be styled. The datalist stays the source.
const Picker = { input: null, box: null, items: [], active: -1 };

function pickerOptions(input) {
  const list = document.getElementById(input.dataset.picker);
  return list ? [...list.options].map(o => o.value) : [];
}

function pickerRender() {
  const { input, box } = Picker;
  const all = pickerOptions(input);
  const q = input.value.trim().toLowerCase();
  const exact = all.some(f => f.toLowerCase() === q);
  const words = exact ? [] : q.split(/[\s/]+/).filter(Boolean);
  Picker.items = all.filter(f => words.every(w => f.toLowerCase().includes(w)));
  Picker.active = Picker.items.findIndex(f => f.toLowerCase() === q);
  if (!Picker.items.length) { box.hidden = true; return; }
  box.innerHTML = Picker.items.map((f, i) => {
    const cut = f.lastIndexOf('/');
    const head = cut >= 0 ? `<span class="picker-head">${esc(f.slice(0, cut + 1))}</span>` : '';
    return `<div class="picker-item${i === Picker.active ? ' active' : ''}" data-i="${i}" role="option">${head}${esc(f.slice(cut + 1))}</div>`;
  }).join('');
  const r = input.getBoundingClientRect();
  const below = window.innerHeight - r.bottom - 12;
  const above = r.top - 12;
  const up = below < 240 && above > below;
  box.style.left = `${Math.max(8, Math.min(r.left, window.innerWidth - Math.max(r.width, 420) - 8))}px`;
  box.style.minWidth = `${Math.max(r.width, 420)}px`;
  box.style.maxHeight = `${Math.min(window.innerHeight * 0.6, up ? above : below)}px`;
  box.style.top = up ? '' : `${r.bottom + 4}px`;
  box.style.bottom = up ? `${window.innerHeight - r.top + 4}px` : '';
  box.hidden = false;
  pickerScroll();
}

function pickerScroll() {
  const el = Picker.box.querySelector('.picker-item.active');
  if (el) el.scrollIntoView({ block: 'nearest' });
}

function pickerChoose(i) {
  const { input } = Picker;
  input.value = Picker.items[i];
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  Picker.box.hidden = true;
}

function initPicker() {
  const box = document.createElement('div');
  box.className = 'picker';
  box.setAttribute('role', 'listbox');
  box.hidden = true;
  document.body.appendChild(box);
  Picker.box = box;
  // mousedown, not click: keep the focus in the input
  box.addEventListener('mousedown', e => {
    const el = e.target.closest('.picker-item');
    e.preventDefault();
    if (el) pickerChoose(+el.dataset.i);
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches('input[data-picker]') && !e.target.disabled) { Picker.input = e.target; pickerRender(); }
  });
  document.addEventListener('focusout', e => {
    if (e.target === Picker.input) box.hidden = true;
  });
  document.addEventListener('input', e => {
    if (e.target === Picker.input && document.activeElement === e.target) pickerRender();
  });
  document.addEventListener('keydown', e => {
    if (e.target !== Picker.input) return;
    if (box.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { pickerRender(); e.preventDefault(); return; }
    if (box.hidden) return;
    const n = Picker.items.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      Picker.active = (Picker.active + (e.key === 'ArrowDown' ? 1 : -1) + n) % n;
      box.querySelectorAll('.picker-item').forEach((el, i) => el.classList.toggle('active', i === Picker.active));
      pickerScroll();
      e.preventDefault();
    } else if (e.key === 'Enter' && Picker.active >= 0) {
      pickerChoose(Picker.active);
      e.preventDefault();
    } else if (e.key === 'Escape') {
      box.hidden = true;
      e.preventDefault();
    }
  });
  window.addEventListener('resize', () => { box.hidden = true; });
  document.addEventListener('scroll', e => { if (!box.contains(e.target)) box.hidden = true; }, true);
}


// ------------------------------------------------------------------- tags

async function loadTags() {
  try {
    State.tagList = await api('tags?' + areaParam());
  } catch { return; }
  $('tag-list').innerHTML = State.tagList.map(x => `<option value="${esc(x.name)}">`).join('');
  const plain = State.tagList;
  $('tag-panel').hidden = !plain.length;
  const shut = store.get('tagsShut', false);
  $('tag-panel').classList.toggle('is-shut', shut);
  $('tag-head').setAttribute('aria-expanded', !shut);
  $('tag-head').querySelector('.tree-caret').classList.toggle('is-open', !shut);
  $('tag-head').querySelector('.tag-panel__n').textContent = plain.length;
  const cloud = $('tag-cloud');
  cloud.innerHTML = plain.map(x =>
    `<button type="button" class="tag tag--cloud" data-tag="${esc(x.name)}" aria-pressed="${State.tags.has(x.name)}">` +
    `${esc(x.name)} <span class="tag__n">${x.count}</span></button>`).join('');
  cloud.querySelectorAll('[data-tag]').forEach(b => b.addEventListener('click', () => toggleTagFilter(b.dataset.tag)));
}

function toggleTagFilter(tag) {
  if (State.tags.has(tag)) State.tags.delete(tag); else State.tags.add(tag);
  $('tree-panel').classList.remove('is-open');
  loadDocs();
  loadTags();
}

// Chips with × plus an input (folder-picker style suggestions from #tag-list).
// onSave(tags) persists and returns the stored tags. box.flush() adds what is still typed.
function tagEditor(box, tags, onSave) {
  let current = [...tags];
  let keepFocus = false;
  const render = () => {
    const focused = keepFocus || box.contains(document.activeElement);
    keepFocus = false;
    box.innerHTML = current.map((x, i) =>
      `<span class="tag">${esc(x)}<button type="button" class="tag__x" data-i="${i}" aria-label="${esc(t('tags.del'))}">×</button></span>`).join('') +
      `<input class="tag-input" data-picker="tag-list" autocomplete="off" placeholder="${esc(t('tags.new'))}">`;
    box.querySelectorAll('.tag__x').forEach(b => b.addEventListener('click', () => save(current.filter((_, i) => i !== +b.dataset.i))));
    const input = box.querySelector('input');
    input.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ',') {
        if (ev.key === 'Enter' && !Picker.box.hidden && Picker.active >= 0) return;   // the picker takes it
        ev.preventDefault();
        add(input.value);
      } else if (ev.key === 'Backspace' && !input.value && current.length) {
        save(current.slice(0, -1));
      }
    });
    input.addEventListener('change', () => add(input.value));
    if (focused) input.focus();
  };
  const add = value => {
    const tag = value.replace(/[,#]/g, ' ').replace(/\s+/g, ' ').trim();
    const input = box.querySelector('input');
    if (!tag || current.some(x => x.toLowerCase() === tag.toLowerCase())) { if (input) input.value = ''; return; }
    save([...current, tag]);
  };
  const save = async next => {
    keepFocus = box.contains(document.activeElement);
    try {
      current = await onSave(next);
    } catch (e) {
      alert(errText(e));
    }
    render();
  };
  box.flush = () => {
    const input = box.querySelector('input');
    const tag = input ? input.value.replace(/[,#]/g, ' ').replace(/\s+/g, ' ').trim() : '';
    return tag && !current.some(x => x.toLowerCase() === tag.toLowerCase()) ? [...current, tag] : current;
  };
  render();
}

function renderBulk() {
  const visible = new Set(State.items.map(d => d.id));
  [...State.sel].forEach(id => { if (!visible.has(id)) State.sel.delete(id); });
  $('bulk').hidden = !State.sel.size;
  $('bulk-count').textContent = t('tags.sel', { n: State.sel.size });
  const all = $('chk-all');
  all.checked = State.items.length > 0 && State.sel.size === State.items.length;
  all.indeterminate = State.sel.size > 0 && !all.checked;
}

async function bulkTag(mode) {
  const tag = $('bulk-tag').value.replace(/[,#]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!tag || !State.sel.size) { $('bulk-tag').focus(); return; }
  try {
    const r = await api('tags/change', { method: 'POST', body: JSON.stringify({ ids: [...State.sel], [mode]: [tag] }) });
    setMsg($('bulk-msg'), t('tags.done', { n: r.changed }), true);
    $('bulk-tag').value = '';
    await Promise.all([loadDocs(), loadTags()]);
  } catch (e) {
    setMsg($('bulk-msg'), errText(e), false);
  }
}

function initTags() {
  document.querySelectorAll('[data-sort]').forEach(b => b.addEventListener('click', () => setSort(b.dataset.sort)));
  $('chk-all').addEventListener('change', ev => {
    State.items.forEach(d => { if (ev.target.checked) State.sel.add(d.id); else State.sel.delete(d.id); });
    renderList();
  });
  $('bulk-add').addEventListener('click', () => bulkTag('add'));
  $('bulk-remove').addEventListener('click', () => bulkTag('remove'));
  $('bulk-clear').addEventListener('click', () => { State.sel.clear(); renderList(); });
  $('home').addEventListener('click', ev => { ev.preventDefault(); goHome(); });
  $('chk-best').addEventListener('change', ev => { State.best = ev.target.checked; loadDocs(); });
  $('sel-kind').value = State.kind;
  $('sel-kind').addEventListener('change', ev => { State.kind = ev.target.value; store.set('kind', State.kind); loadDocs(); });
  $('tag-head').addEventListener('click', () => { store.set('tagsShut', !store.get('tagsShut', false)); loadTags(); });
  $('bulk-tag').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && (Picker.box.hidden || Picker.active < 0)) { ev.preventDefault(); bulkTag('add'); }
  });
}


// ------------------------------------------------- move, trash, undo

const canWrite = doc => !!doc && (State.me.write_areas || []).includes(doc.area);

function toast(html, action, ms = 8000) {
  const box = $('toast');
  clearTimeout(box._timer);
  box.innerHTML = `<span>${html}</span>`;
  if (action) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fd-button fd-button--transparent toast__action';
    b.textContent = action.label;
    b.addEventListener('click', () => { box.hidden = true; action.run(); });
    box.appendChild(b);
  }
  const x = document.createElement('button');
  x.type = 'button';
  x.className = 'fd-button fd-button--transparent toast__close';
  x.textContent = '✕';
  x.addEventListener('click', () => { box.hidden = true; });
  box.appendChild(x);
  box.hidden = false;
  box._timer = setTimeout(() => { box.hidden = true; }, ms);
}

async function refreshArchive() {
  await Promise.all([loadDocs(), loadTree(), loadStatus()].map(p => p.catch(() => null)));
}

// ------------------------------------------------- a small dialog that asks

// fields: [{key, label, value, placeholder, options: [{value, label}]}]; resolves to the values, or null
function ask({ title, text = '', ok, fields = [], run }) {
  const dlg = $('ask-dlg');
  $('ask-title').textContent = title;
  $('ask-text').textContent = text;
  $('ask-text').hidden = !text;
  $('ask-ok').textContent = ok;
  $('ask-error').hidden = true;
  const box = $('ask-fields');
  box.innerHTML = '';
  box.hidden = !fields.length;
  for (const f of fields) {
    const label = document.createElement('label');
    label.className = 'fd-form-label';
    label.htmlFor = 'askf-' + f.key;
    label.textContent = f.label;
    let input;
    if (f.options) {
      input = document.createElement('select');
      f.options.forEach(o => input.add(new Option(o.label, o.value)));
    } else {
      input = document.createElement('input');
      input.autocomplete = 'off';
      if (f.placeholder) input.placeholder = f.placeholder;
      if (f.list) input.setAttribute('list', f.list);
    }
    input.className = 'fd-input';
    input.id = 'askf-' + f.key;
    input.value = f.value ?? '';
    box.append(label, input);
  }
  return new Promise(resolve => {
    const form = $('ask-form');
    const finish = value => {
      form.onsubmit = null;
      dlg.onclose = null;
      $('ask-cancel').onclick = null;
      if (dlg.open) dlg.close();
      resolve(value);
    };
    form.onsubmit = async ev => {
      ev.preventDefault();
      const values = Object.fromEntries(fields.map(f => [f.key, $('askf-' + f.key).value.trim()]));
      if (!run) return finish(values);
      $('ask-ok').disabled = true;
      try {
        finish(await run(values));
      } catch (e) {            // the dialog stays open, so the entry can be corrected
        $('ask-error').textContent = errText(e);
        $('ask-error').hidden = false;
      } finally { $('ask-ok').disabled = false; }
    };
    $('ask-cancel').onclick = () => finish(null);
    dlg.onclose = () => finish(null);
    dlg.showModal();
    const first = box.querySelector('input, select');
    if (first) { first.focus(); if (first.select) first.select(); } else $('ask-ok').focus();
  });
}

// ------------------------------------------------- new page, rename, move, trash

const writeAreas = () => State.areas.filter(a => (State.me.write_areas || []).includes(a.name));

async function afterChange(doc) {
  await Promise.all([refreshArchive(), loadPins().catch(() => null)]);
  if (!$('startpage').hidden) loadStart();
  if (!$('pagepage').hidden && Page.doc && doc && Page.doc.id === doc.id && !Edit.on) openPageView(doc.id);
  if (State.selected && doc && State.selected.id === doc.id) closePreview();
}

async function newPage(preset = {}) {
  const areas = writeAreas();
  if (!areas.length) return;
  const first = areas.find(a => a.name === preset.area) || areas.find(a => State.active.has(a.name)) || areas[0];
  const fields = [{ key: 'title', label: t('new.title') }];
  if (areas.length > 1) fields.push({ key: 'area', label: t('new.area'), value: first.name, options: areas.map(a => ({ value: a.name, label: areaLabel(a.name) })) });
  const folder = preset.folder ?? ($('startpage').hidden ? State.folder : '');
  fields.push({ key: 'folder', label: t('new.folder'), value: folder, placeholder: t('new.folder.ph') });
  const doc = await ask({ title: t('new.page'), ok: t('new.ok'), fields,
    run: v => api('pages', { method: 'POST', body: JSON.stringify({ area: v.area || first.name, folder: v.folder, title: v.title }) }) });
  if (!doc) return;
  refreshArchive();
  Edit.auto = doc.id;
  location.hash = '#/seite/' + doc.id;
}

const linksNote = done => (!done.links_updated ? ''
  : ' ' + (done.links_updated === 1 ? t('ln.updated.one') : t('ln.updated', { n: done.links_updated })));

async function renameDoc(doc) {
  const done = await ask({ title: t('rn.title'), ok: t('rn.ok'), fields: [{ key: 'title', label: t('new.title'), value: doc.title }],
    run: v => api(`documents/${doc.id}/rename`, { method: 'POST', body: JSON.stringify({ title: v.title }) }) });
  if (!done) return;
  toast(esc(t('rn.done', { title: done.title }) + linksNote(done)));
  afterChange(done);
}

async function moveDoc(doc) {
  const areas = writeAreas();
  const fields = [];
  if (areas.length > 1) fields.push({ key: 'area', label: t('new.area'), value: doc.area, options: areas.map(a => ({ value: a.name, label: areaLabel(a.name) })) });
  fields.push({ key: 'folder', label: t('new.folder'), value: doc.folder, placeholder: t('new.folder.ph') });
  const done = await ask({ title: `${t('mv.title')}: ${doc.title}`, ok: t('mv.ok'), fields,
    run: v => api(`documents/${doc.id}/move`, { method: 'POST', body: JSON.stringify({ folder: v.folder, area: v.area || doc.area }) }) });
  if (!done) return;
  toast(esc(t('mv.done', { folder: [areaLabel(done.area), ...(done.folder ? done.folder.split('/') : [])].join(' › ') }) + linksNote(done)));
  afterChange(done);
}

async function trashDoc(doc) {
  let days = 30;
  try { days = (await api('trash')).days; } catch { /* keep */ }
  const done = await ask({ title: t('tr.q', { title: doc.title }), text: days > 0 ? t('tr.hint', { days }) : '', ok: t('tr.ok'),
    run: () => api(`documents/${doc.id}/trash`, { method: 'POST' }) });
  if (!done) return;
  if (!$('pagepage').hidden && Page.doc && Page.doc.id === doc.id) location.hash = '#/';
  if (State.selected && State.selected.id === doc.id) closePreview();
  await afterChange(null);
  toast(esc(t('tr.done', { title: doc.title })), { label: t('tr.undo'), run: async () => {
    try {
      const back = await api('trash/restore', { method: 'POST', body: JSON.stringify({ trash_path: done.trash_path }) });
      toast(esc(t('tr.back', { title: back.title })));
      afterChange(null);
    } catch (e) { toast(esc(errText(e))); }
  } }, 15000);
}

// ------------------------------------------------- questions to the archive

const Ask = { token: 0, question: '' };
// a question is more than a search word: several words, or a question mark
const canAsk = text => !!(State.status && State.status.ask) && (/\?\s*$/.test(text) || text.trim().split(/\s+/).length >= 3);

function paintAskButton() {
  $('btn-ask').hidden = !canAsk(State.query);
  if (State.query.trim() !== Ask.question) closeAsk();       // the answer belongs to the question it was given for
}

function closeAsk() {
  Ask.token++;
  Ask.question = '';
  $('ask-box').hidden = true;
}

async function askArchive() {
  const question = State.query.trim();
  if (question.length < 3) return;
  const token = ++Ask.token;
  Ask.question = question;
  $('ask-box').hidden = false;
  $('ask-question').textContent = question;
  $('ask-answer').innerHTML = `<p class="ask-wait">${esc(t('ask.loading'))}</p>`;
  $('ask-sources').hidden = true;
  $('ask-note').hidden = true;
  let data;
  try {
    data = await api('ask', { method: 'POST', body: JSON.stringify({ question, areas: [...State.active].join(',') }) });
  } catch (e) {
    if (token === Ask.token) $('ask-answer').innerHTML = `<p class="ask-error">${esc(errText(e))}</p>`;
    return;
  }
  if (token !== Ask.token) return;
  if (!data.found) { $('ask-answer').innerHTML = `<p>${esc(t('ask.none'))}</p>`; return; }
  const byNumber = new Map(data.sources.map(s => [s.n, s]));
  // the answer is the model's text: rendered as Markdown, cleaned, its [n] turned into links to the sources
  const html = DOMPurify.sanitize(marked.parse(data.answer, { gfm: true, breaks: false }));
  $('ask-answer').innerHTML = html.replace(/\[(\d{1,2})\]/g, (all, n) =>
    (byNumber.has(Number(n)) ? `<button type="button" class="ask-ref" data-n="${Number(n)}">${Number(n)}</button>` : all));
  const cited = data.sources.filter(s => s.cited);
  const box = $('ask-sources');
  box.innerHTML = `<h4 class="ask-sources__title">${esc(t('ask.sources'))}</h4>`;
  for (const s of cited.length ? cited : data.sources.slice(0, 3)) {
    const where = [areaLabel(s.area), ...(s.folder ? s.folder.split('/') : [])].join(' › ');
    const spot = s.page ? t('ask.page', { n: s.page }) : s.heading;
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'ask-source';
    item.dataset.n = s.n;
    item.innerHTML = `<span class="ask-ref ask-ref--static">${s.n}</span>` +
      `<span class="ask-source__main"><span class="ask-source__title"><span class="doc-kind doc-kind--${esc(s.ext)}">${s.ext === 'md' ? '¶' : 'PDF'}</span>${esc(s.title)}` +
      `${spot ? ` <span class="ask-source__spot">· ${esc(spot)}</span>` : ''}</span>` +
      `<span class="ask-source__where">${esc(where)}</span><span class="ask-source__text">${esc(s.excerpt)}</span></span>`;
    item.addEventListener('click', () => openSource(s));
    box.appendChild(item);
  }
  box.hidden = false;
  $('ask-answer').querySelectorAll('.ask-ref').forEach(b => b.addEventListener('click', () => {
    const target = box.querySelector(`.ask-source[data-n="${b.dataset.n}"]`);
    if (target) { target.scrollIntoView({ block: 'nearest' }); target.classList.add('is-flash'); setTimeout(() => target.classList.remove('is-flash'), 1200); }
    else openSource(byNumber.get(Number(b.dataset.n)));
  }));
  $('ask-note').textContent = t('ask.note', { model: data.model, seconds: data.seconds, n: data.sources.length });
  $('ask-note').hidden = false;
}

// a page opens in the reading view, a PDF at the page the passage stands on
function openSource(s) {
  if (s.ext === 'md') { location.hash = '#/seite/' + s.id; return; }
  location.hash = `#/pdf/${s.id}${s.page ? '/' + s.page : ''}`;
}

// ------------------------------------------------- trash

const when = iso => new Date(iso).toLocaleString(LANG, { dateStyle: 'medium', timeStyle: 'short' });

// ---------------------------------------------------------------- inbox
// "_Eingang" next to the areas: files dropped here (or onto the share, or via kDrive) wait until
// someone files them. Area and folder come from the subfolder they sit in, the title from the name.

function paintInboxCount(n) {
  document.querySelectorAll('.inbox-link').forEach(a => { a.hidden = n === null || n === undefined; });
  document.querySelectorAll('.inbox-badge').forEach(b => { b.hidden = !n; b.textContent = n || ''; });
}

let inboxItems = [];
let inboxAuto = false;
let inboxPoll = null;
let inboxPolls = 0;

async function loadInbox() {
  document.title = t('in.title') + ' – Wissen!';
  let data;
  try { data = await api('inbox'); } catch (e) { toast(esc(errText(e))); return; }
  inboxItems = data.items;
  inboxAuto = data.auto;
  // with the automatic AI on, files nobody placed yet get their suggestion within a minute: look again
  clearTimeout(inboxPoll);
  const waiting = inboxAuto && inboxItems.some(aiPending);
  if (waiting && inboxPolls < 20 && location.hash.startsWith('#/eingang')) {
    inboxPolls++;
    inboxPoll = setTimeout(() => { if (location.hash.startsWith('#/eingang')) loadInbox(); }, 6000);
  } else if (!waiting) inboxPolls = 0;
  $('in-where').textContent = t('in.where', { folder: data.folder });
  paintInboxCount(data.items.length);
  renderInbox();
  try {          // folders of the areas one may write to, offered while typing the folder
    const tree = await api('tree?areas=' + encodeURIComponent(data.areas.join(',')));
    const paths = [];
    const walk = node => { (node.children || []).forEach(c => { paths.push(c.path); walk(c); }); };
    walk(tree);
    $('in-folders').innerHTML = [...new Set(paths)].sort((a, b) => a.localeCompare(b, LANG, { numeric: true }))
      .map(f => `<option value="${esc(f)}"></option>`).join('');
  } catch { /* typing still works */ }
}

const aiPending = item => !item.suggestion.ai && !item.suggestion.area && !item.ai_failed;

function placeOf(s) {
  if (!s || !s.area) return t('in.nowhere');
  return [areaLabel(s.area), ...(s.folder ? s.folder.split('/') : [])].join(' › ');
}

function renderInbox() {
  const box = $('in-items');
  box.innerHTML = '';
  for (const item of inboxItems) {
    const s = item.suggestion;
    const card = document.createElement('div');
    card.className = 'in-card';
    card.innerHTML =
      `<a class="in-card__cover" href="api/inbox/${esc(item.key)}/file" target="_blank" rel="noopener" title="${esc(t('in.open'))}">` +
        `<img src="api/inbox/${esc(item.key)}/thumb" alt="" loading="lazy" decoding="async"></a>` +
      `<div class="in-card__body">` +
        `<div class="in-card__title">${esc(s.title)}</div>` +
        `<div class="in-card__place">${s.area ? `<span class="area-dot" style="--dot:${areaColor(s.area)}"></span>` : ''}` +
          `<span>${esc(placeOf(s))}</span>${s.ai ? ` <span class="in-card__ai">${esc(t('in.sugg.ai'))}</span>`
            : inboxAuto && aiPending(item) ? ` <span class="in-card__ai in-card__ai--wait">${esc(t('in.ai.busy'))}</span>`
            : item.ai_failed ? ` <span class="in-card__ai in-card__ai--fail">${esc(t('in.ai.failed'))}</span>` : ''}</div>` +
        `<div class="in-card__meta">${esc(item.rel)} · ${esc(formatSize(item.size))} · ${esc(new Date(item.added).toLocaleString(LANG, { dateStyle: 'short', timeStyle: 'short' }))}</div>` +
        (item.duplicate ? `<div class="in-card__dup">${esc(t('in.dup', { path: item.duplicate }))}</div>` : '') +
        `<div class="in-card__actions">` +
          `<button type="button" class="fd-button fd-button--emphasized" data-k="file">${esc(t('in.file'))}</button>` +
          (State.status && State.status.ask ? `<button type="button" class="fd-button" data-k="ai">${esc(t('in.ai'))}</button>` : '') +
          `<button type="button" class="fd-button fd-button--transparent trash-purge" data-k="delete">${esc(t('in.delete'))}</button>` +
        `</div>` +
      `</div>`;
    const img = card.querySelector('img');
    img.addEventListener('error', () => {
      img.replaceWith(Object.assign(document.createElement('span'), { className: 'shelf-card__none', textContent: 'PDF' }));
    }, { once: true });
    card.querySelector('[data-k=file]').addEventListener('click', () => fileInboxItem(item));
    card.querySelector('[data-k=ai]')?.addEventListener('click', ev => askInboxAI(item, ev.currentTarget));
    card.querySelector('[data-k=delete]').addEventListener('click', () => deleteInboxItem(item));
    box.appendChild(card);
  }
  $('in-empty').hidden = inboxItems.length > 0;
}

function formatSize(bytes) {
  return bytes >= 1048576 ? (bytes / 1048576).toLocaleString(LANG, { maximumFractionDigits: 1 }) + ' MB'
    : Math.max(1, Math.round(bytes / 1024)) + ' KB';
}

async function fileInboxItem(item) {
  const s = item.suggestion;
  const areas = writeAreas();
  if (!areas.length) return;
  const area = areas.some(a => a.name === s.area) ? s.area : (areas.find(a => State.active.has(a.name)) || areas[0]).name;
  const fields = [{ key: 'title', label: t('new.title'), value: s.title }];
  if (areas.length > 1) fields.push({ key: 'area', label: t('new.area'), value: area, options: areas.map(a => ({ value: a.name, label: areaLabel(a.name) })) });
  fields.push({ key: 'folder', label: t('new.folder'), value: s.folder, placeholder: t('new.folder.ph'), list: 'in-folders' });
  const send = (v, force) => api(`inbox/${item.key}/file`, { method: 'POST',
    body: JSON.stringify({ area: v.area || area, folder: v.folder, title: v.title, force }) });
  const done = await ask({ title: t('in.file.title', { name: item.name }), ok: item.duplicate ? t('in.dup.force') : t('in.file.ok'),
    text: item.duplicate ? t('in.dup', { path: item.duplicate }) : '', fields, run: v => send(v, !!item.duplicate) });
  if (!done) return;
  toast(esc(t('in.filed', { title: done.title })), { label: t('in.open'), run: () => { location.hash = '#/'; selectFolder(done.folder || ''); } });
  refreshArchive();
  loadInbox();
}

async function askInboxAI(item, btn) {
  btn.disabled = true;
  btn.textContent = t('in.ai.busy');
  try {
    await api(`inbox/${item.key}/ai`, { method: 'POST' });
    await loadInbox();              // the server keeps the answer: it stays after reloading and filing
  } catch (e) {
    toast(esc(errText(e)));
    btn.disabled = false;
    btn.textContent = t('in.ai');
  }
}

async function deleteInboxItem(item) {
  const done = await ask({ title: t('in.delete.q', { name: item.name }), text: t('in.delete.hint'), ok: t('in.delete'),
    run: () => api(`inbox/${item.key}`, { method: 'DELETE' }) });
  if (!done) return;
  toast(esc(t('in.deleted', { name: item.name })));
  loadInbox();
}

async function uploadToInbox(files) {
  files = [...files].filter(f => f.size > 0);
  if (!files.length) return;
  if (location.hash !== '#/eingang') location.hash = '#/eingang';
  const busy = $('in-busy');
  let ok = 0;
  try {
    for (const [i, f] of files.entries()) {
      busy.hidden = false;
      busy.textContent = t('in.uploading', { n: i + 1, total: files.length });
      try {
        const res = await fetch('api/inbox/upload?name=' + encodeURIComponent(f.name), {
          method: 'POST', body: f, credentials: 'same-origin',
          headers: { 'Content-Type': 'application/octet-stream', 'X-Client-Id': CLIENT_ID } });
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).detail || res.statusText);
        ok++;
      } catch (e) { toast(esc(`${f.name}: ${errText(e)}`)); }
    }
  } finally { busy.hidden = true; }
  if (ok) toast(esc(t('in.uploaded', { n: ok })), null, 4000);
  loadInbox();
}

function initInbox() {
  $('in-files').addEventListener('change', ev => { uploadToInbox(ev.target.files); ev.target.value = ''; });
  const drop = $('in-drop');
  // files dragged anywhere onto the window go to the inbox – for anyone who may file somewhere
  const veil = $('drop-veil');
  // while a page is being edited, a dropped picture belongs to the page (the editor takes it)
  const canDrop = ev => State.me && !Edit.on && !dragDocs && (State.me.write_areas || []).length
    && [...(ev.dataTransfer?.types || [])].includes('Files');
  let depth = 0;
  window.addEventListener('dragenter', ev => { if (!canDrop(ev)) return; depth++; veil.hidden = false; drop.classList.add('is-over'); });
  window.addEventListener('dragleave', ev => { if (!canDrop(ev)) return; if (--depth <= 0) { depth = 0; veil.hidden = true; drop.classList.remove('is-over'); } });
  window.addEventListener('dragover', ev => { if (canDrop(ev)) ev.preventDefault(); });
  window.addEventListener('drop', ev => {
    if (!canDrop(ev) || ev.defaultPrevented) return;
    ev.preventDefault();
    depth = 0;
    veil.hidden = true;
    drop.classList.remove('is-over');
    uploadToInbox(ev.dataTransfer.files);
  });
}

async function loadTrash() {
  document.title = t('trash.title') + ' – Wissen!';
  let data;
  try { data = await api('trash'); } catch (e) { toast(esc(errText(e))); return; }
  $('trash-note').textContent = data.days > 0 ? t('trash.note', { days: data.days }) : t('trash.note.never');
  const rows = $('trash-rows');
  rows.innerHTML = '';
  const today = new Date(new Date().toISOString().slice(0, 10));
  for (const item of data.items) {
    const left = data.days > 0 ? data.days - Math.round((today - new Date(item.deleted)) / 86400000) : null;
    const tr = document.createElement('tr');
    tr.className = 'fd-table__row';
    const place = [areaLabel(item.area), ...(item.folder ? item.folder.split('/') : [])].join(' › ');
    tr.innerHTML =
      `<td class="fd-table__cell"><div class="doc-title"><span class="doc-kind doc-kind--${esc(item.ext)}">${item.ext === 'md' ? '¶' : 'PDF'}</span>${esc(item.title)}</div></td>` +
      `<td class="fd-table__cell"><span class="doc-area"><span class="area-dot" style="--dot:${areaColor(item.area)}"></span>${esc(place)}</span></td>` +
      `<td class="fd-table__cell col-date">${esc(formatDate(item.deleted))}</td>` +
      `<td class="fd-table__cell">${left === null ? '–' : esc(left <= 0 ? t('trash.today') : left === 1 ? t('trash.day') : t('trash.days', { n: left }))}</td>` +
      `<td class="fd-table__cell trash-actions">` +
        `<button type="button" class="fd-button fd-button--transparent" data-k="view">${esc(t('trash.view'))}</button>` +
        ((State.me.write_areas || []).includes(item.area)
          ? `<button type="button" class="fd-button" data-k="restore">${esc(t('trash.restore'))}</button>` +
            `<button type="button" class="fd-button fd-button--transparent trash-purge" data-k="purge">${esc(t('trash.purge'))}</button>` : '') +
      `</td>`;
    tr.querySelector('[data-k=view]').addEventListener('click', () => viewTrashed(item));
    tr.querySelector('[data-k=purge]')?.addEventListener('click', async () => {
      const done = await ask({ title: t('trash.purge.q', { title: item.title }), text: t('trash.purge.hint'), ok: t('trash.purge'),
        run: () => api('trash/purge', { method: 'POST', body: JSON.stringify({ trash_path: item.trash_path }) }) });
      if (!done) return;
      toast(esc(t('trash.purged', { title: item.title })));
      loadTrash();
    });
    tr.querySelector('[data-k=restore]')?.addEventListener('click', async () => {
      try {
        const back = await api('trash/restore', { method: 'POST', body: JSON.stringify({ trash_path: item.trash_path }) });
        toast(esc(t('tr.back', { title: back.title })));
        loadTrash();
        afterChange(null);
      } catch (e) { toast(esc(errText(e))); }
    });
    rows.appendChild(tr);
  }
  $('trash-table').hidden = !data.items.length;
  $('trash-empty').hidden = data.items.length > 0;
}

// a binned PDF opens in its own tab; a binned page is shown as it read (its pictures are in the trash too)
async function viewTrashed(item) {
  const url = 'api/trash/file?path=' + encodeURIComponent(item.trash_path);
  if (item.ext !== 'md') { window.open(url, '_blank', 'noopener'); return; }
  try {
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(`${res.status}`);
    const text = await res.text();
    Ver.doc = null;
    $('ver-title').textContent = `${t('trash.title')}: ${item.title}`;
    $('ver-list').hidden = true;
    document.querySelector('#ver-dlg .ver-bar').hidden = true;
    $('ver-legend').hidden = true;
    const view = $('ver-view');
    view.className = 'ver-view md';
    view.innerHTML = DOMPurify.sanitize(marked.parse(splitHead(text), { gfm: true, breaks: false }));
    view.querySelectorAll('img').forEach(img => img.remove());
    view.querySelectorAll('a[href]').forEach(a => { a.removeAttribute('href'); });
    $('ver-dlg').showModal();
  } catch (e) { toast(esc(errText(e))); }
}

// ------------------------------------------------- versions of a page

const Ver = { doc: null, items: [], current: null, loaded: null, mode: 'diff' };

async function openVersions(doc) {
  let items;
  try { items = (await api(`documents/${doc.id}/versions`)).items; } catch (e) { toast(esc(errText(e))); return; }
  if (!items.length) { toast(esc(t('ver.none'))); return; }
  Ver.doc = doc;
  Ver.items = items;
  $('ver-title').textContent = t('ver.title', { title: doc.title });
  $('ver-list').hidden = false;
  document.querySelector('#ver-dlg .ver-bar').hidden = false;
  $('ver-restore').hidden = !canWrite(doc);
  const list = $('ver-list');
  list.innerHTML = '';
  for (const item of items) {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="ver-item" data-v="${esc(item.v)}">` +
      `<span class="ver-item__at">${esc(when(item.at))}</span>` +
      `<span class="ver-item__by">${esc(t('ver.before'))} · ${esc(item.by)}</span></button>`;
    li.firstChild.addEventListener('click', () => showVersion(item));
    list.appendChild(li);
  }
  $('ver-dlg').showModal();
  showVersion(items[0]);
}

async function showVersion(item) {
  Ver.current = item;
  document.querySelectorAll('.ver-item').forEach(b => b.classList.toggle('is-selected', b.dataset.v === item.v));
  try {
    Ver.loaded = await api(`documents/${Ver.doc.id}/versions/${item.v}?compare=true`);
  } catch (e) { toast(esc(errText(e))); return; }
  if (Ver.current === item) paintVersion();
}

function paintVersion() {
  const view = $('ver-view');
  const diff = Ver.mode === 'diff';
  $('ver-mode-diff').setAttribute('aria-pressed', diff);
  $('ver-mode-text').setAttribute('aria-pressed', !diff);
  $('ver-legend').hidden = !diff || !Ver.loaded.diff;
  view.scrollTop = 0;
  if (!diff) {
    view.className = 'ver-view md';
    renderPage(view, Ver.doc, Ver.loaded.text);
    return;
  }
  view.className = 'ver-view ver-view--diff';
  if (!Ver.loaded.diff) { view.innerHTML = `<p class="start-hint">${esc(t('ver.same'))}</p>`; return; }
  // unified diff from the version to the page as it is now: "-" was there then, "+" came since
  view.innerHTML = diffHtml(Ver.loaded.diff);
}

function diffHtml(diff) {
  return diff.replace(/\n$/, '').split('\n').slice(2).map(line => {
    const kind = line.startsWith('@@') ? 'hunk' : line.startsWith('-') ? 'del' : line.startsWith('+') ? 'add' : 'same';
    const text = kind === 'hunk' ? '⋯' : line.slice(1);
    return `<div class="diff-line diff-line--${kind}">${esc(text) || '&nbsp;'}</div>`;
  }).join('');
}

async function restoreVersion() {
  const item = Ver.current, doc = Ver.doc;
  if (!item || !doc || !confirm(t('ver.restore.q', { at: when(item.at) }))) return;
  try {
    await api(`documents/${doc.id}/versions/${item.v}/restore`, { method: 'POST' });
  } catch (e) { toast(esc(errText(e))); return; }
  $('ver-dlg').close();
  toast(esc(t('ver.restored', { at: when(item.at) })));
  afterChange(doc);
}

// pinned cards can be dragged into another order; the order belongs to the account
function initPinDrag() {
  const box = $('start-pins');
  let dragged = null;
  const order = () => [...box.querySelectorAll('.start-card')].map(c => c.dataset.id);
  let before = '';
  box.addEventListener('dragstart', ev => {
    dragged = ev.target.closest('.start-card');
    if (!dragged) return;
    before = order().join(',');
    dragged.classList.add('is-dragging');
    ev.dataTransfer.effectAllowed = 'move';
    ev.dataTransfer.setData('text/plain', dragged.dataset.id);
  });
  box.addEventListener('dragover', ev => {
    if (!dragged) return;
    ev.preventDefault();
    const over = ev.target.closest('.start-card');
    if (!over || over === dragged) return;
    const r = over.getBoundingClientRect();
    // cards stand in rows: past the middle of the card under the pointer means "behind it"
    const after = ev.clientY > r.bottom ? true : ev.clientY < r.top ? false : ev.clientX > r.left + r.width / 2;
    box.insertBefore(dragged, after ? over.nextSibling : over);
  });
  box.addEventListener('drop', ev => { if (dragged) ev.preventDefault(); });
  box.addEventListener('dragend', async () => {
    if (!dragged) return;
    dragged.classList.remove('is-dragging');
    dragged = null;
    const ids = order();
    if (ids.join(',') === before) return;
    try { State.pins = (await api('me/pins', { method: 'PUT', body: JSON.stringify({ ids }) })).items; }
    catch (e) { toast(esc(errText(e))); loadStart(); }
  });
}

function initVersions() {
  initPinDrag();
  $('ver-close').addEventListener('click', () => $('ver-dlg').close());
  $('ver-mode-diff').addEventListener('click', () => { Ver.mode = 'diff'; if (Ver.loaded) paintVersion(); });
  $('ver-mode-text').addEventListener('click', () => { Ver.mode = 'text'; if (Ver.loaded) paintVersion(); });
  $('ver-restore').addEventListener('click', restoreVersion);
}

// ------------------------------------------------- editing a page

const HEARTBEAT = 4 * 60 * 1000;   // the lock runs out after ten minutes without one
const Edit = {
  on: false, auto: null, doc: null, version: '', saved: '', beat: null,
  preview: store.get('ed.preview', true),
  mode: 'source',        // 'source' = markdown text, 'rich' = formatted (WYSIWYG)
  rich: null,            // the formatted editor while it is open
  richBase: '',          // the text it was opened with
  richChanged: false,    // something was changed in it since
  dirty() {
    if (!this.on) return false;
    if (this.rich) return this.richChanged || this.richBase !== this.saved;
    return $('ed-text').value !== this.saved;
  },
};

let richBundle = null;
function loadRichBundle() {
  richBundle ||= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'vendor/milkdown/wissen-editor.js';
    s.onload = resolve;
    s.onerror = () => { richBundle = null; reject(new Error('editor bundle')); };
    document.head.appendChild(s);
  });
  return richBundle;
}

// the text as it would be saved now; from the formatted view only what was touched is rewritten.
// null: the formatted view cannot write this change faithfully – the source is shown instead
function editText() {
  if (!Edit.rich) return $('ed-text').value;
  if (!Edit.richChanged) return Edit.richBase;
  const result = Edit.rich.save();
  if (result.safe) return result.text;
  closeRich(result.text);
  toast(esc(t('ed.unsafe')), null, 60000);
  return null;
}

function closeRich(text) {
  if (!Edit.rich) return;
  try { Edit.rich.destroy(); } catch { /* gone already */ }
  Edit.rich = null;
  $('ed-rich-page').innerHTML = '';
  $('ed-text').value = text;
  Edit.mode = 'source';
  paintEdit();
  paintEditView();
}

async function openRich() {
  const text = $('ed-text').value;
  $('ed-state').textContent = t('ed.loading');
  try {
    await loadRichBundle();
    const doc = Edit.doc;
    Edit.rich = await WissenEditor.create($('ed-rich-page'), text, {
      onChange: () => { if (!Edit.richChanged) { Edit.richChanged = true; paintEdit(); } },
      onSelect: where => {
        $('ed-table-tools').hidden = !where.table;
        document.querySelectorAll('#ed-tools .ed-tool').forEach(b => {
          const on = !!where.active[b.dataset.tool];
          b.classList.toggle('is-active', on);
          if (b.dataset.tool in where.active) b.setAttribute('aria-pressed', on);
        });
      },
      imageUrl: src => (isExternal(src) ? src : assetUrl(doc, src)),
    });
  } catch (e) {
    toast(esc(t('ed.loadfail')));
    paintEdit();
    return false;
  }
  Edit.richBase = text;
  Edit.richChanged = false;
  Edit.mode = 'rich';
  $('ed-table-tools').hidden = true;
  paintEdit();
  Edit.rich.focus();
  return true;
}

async function setEditMode(mode, remember = true) {
  if (!Edit.on || mode === Edit.mode) return;
  if (mode === 'rich') { if (!await openRich()) return; }
  else {
    const text = editText();
    if (text !== null) closeRich(text);
  }
  if (remember && Edit.mode === mode && State.me.editor !== mode) {
    State.me.editor = mode;
    api('me/prefs', { method: 'PUT', body: JSON.stringify({ editor: mode }) }).catch(() => null);
  }
}

function paintEdit() {
  $('ed-state').textContent = Edit.dirty() ? t('ed.dirty') : t('ed.saved');
  $('ed-state').classList.toggle('is-dirty', Edit.dirty());
  $('ed-save').disabled = !Edit.dirty();
  const rich = !!Edit.rich;
  $('ed-mode-source').setAttribute('aria-pressed', !rich);
  $('ed-mode-rich').setAttribute('aria-pressed', rich);
  $('ed-tools').hidden = !rich;
  $('ed-rich').hidden = !rich;
  $('ed-text').hidden = rich;
  $('ed-preview').hidden = rich;                 // the formatted view is its own preview
  $('ed-preview').setAttribute('aria-pressed', Edit.preview);
  $('ed-view').hidden = rich || !Edit.preview;
}

// the preview keeps step with the source: as far down the one, as far down the other
function syncEditView() {
  const area = $('ed-text'), view = $('ed-view');
  if (!Edit.on || Edit.rich || !Edit.preview) return;
  const room = area.scrollHeight - area.clientHeight;
  view.scrollTop = room > 0 ? area.scrollTop / room * (view.scrollHeight - view.clientHeight) : 0;
}

const paintEditView = debounce(async () => {
  if (!(Edit.on && Edit.preview && !Edit.rich)) return;
  await renderPage($('ed-view'), Edit.doc, $('ed-text').value);
  syncEditView();
}, 300);

// How large and how wide pages read. The last setting belongs to the account, so it is the
// same in every browser; it is sent a moment after the slider comes to rest.
const View = { zoom: 100, width: 85 };
const saveView = debounce(() => {
  if (State.me) api('me/prefs', { method: 'PUT', body: JSON.stringify({ zoom: View.zoom, width: View.width }) }).catch(() => null);
}, 600);

function setView({ zoom = View.zoom, width = View.width } = {}, save = true) {
  View.zoom = clamp(Math.round(Number(zoom) / 10) * 10 || 100, 80, 250);
  View.width = clamp(Math.round(Number(width) / 5) * 5 || 85, 40, 100);
  const root = document.documentElement.style;
  root.setProperty('--md-zoom', View.zoom / 100);
  root.setProperty('--md-width', View.width + '%');
  document.querySelectorAll('.zoom__range').forEach(r => { r.value = View.zoom; r.title = `${t('zoom.tip')} – ${View.zoom} %`; });
  document.querySelectorAll('.width__range').forEach(r => { r.value = View.width; r.title = `${t('width.tip')} – ${View.width} %`; });
  if (save) saveView();
  syncEditView();
}

async function startEdit() {
  const doc = Page.doc;
  if (!doc || Edit.on) return;
  let content;
  try {
    await api(`documents/${doc.id}/lock`, { method: 'POST' });
    content = await api(`documents/${doc.id}/content`);
  } catch (e) { toast(esc(errText(e))); return; }
  Edit.on = true;
  Edit.doc = doc;
  Edit.version = content.version;
  Edit.saved = content.body;
  $('ed-text').value = content.body;
  $('ed-title').textContent = doc.title;
  for (const id of ['page-body', 'page-meta']) $(id).hidden = true;
  document.querySelector('#pagepage .page-bar').hidden = true;
  $('page-editor').hidden = false;
  $('pagepage').classList.add('is-editing');
  Edit.mode = 'source';
  paintEdit();
  paintEditView();
  $('ed-text').focus();
  $('ed-text').setSelectionRange(0, 0);
  $('ed-text').scrollTop = 0;
  if (State.me.editor === 'rich') setEditMode('rich', false);    // the view this account used last
  Edit.beat = setInterval(async () => {
    try { await api(`documents/${doc.id}/lock`, { method: 'POST' }); }
    catch (e) { if (e.info && e.info.code === 'locked') toast(esc(t('ed.lost', { by: e.info.by })), null, 60000); }
  }, HEARTBEAT);
}

async function saveEdit() {
  if (!Edit.dirty()) return true;
  const text = editText();
  if (text === null) return false;
  if (text === Edit.saved) {                      // changed and changed back: nothing to write
    if (Edit.rich) { Edit.richChanged = false; Edit.richBase = text; }
    paintEdit();
    return true;
  }
  $('ed-state').textContent = t('ed.saving');
  try {
    const r = await api(`documents/${Edit.doc.id}/content`, { method: 'PUT',
      body: JSON.stringify({ text, body_only: true, base_version: Edit.version }) });
    Edit.version = r.version;
    Edit.saved = text;
    if (Edit.rich) { Edit.richChanged = false; Edit.richBase = text; }
    paintEdit();
    return true;
  } catch (e) {
    paintEdit();
    toast(esc(errText(e)), null, 20000);
    return false;
  }
}

// leave the editor: the lock goes back, the reading view comes back
function endEdit(reload = false) {
  if (!Edit.on) return;
  const doc = Edit.doc;
  clearInterval(Edit.beat);
  if (Edit.rich) { try { Edit.rich.destroy(); } catch { /* gone already */ } Edit.rich = null; $('ed-rich-page').innerHTML = ''; }
  Edit.on = false;
  fetch(`api/documents/${doc.id}/lock`, { method: 'DELETE', credentials: 'same-origin', keepalive: true }).catch(() => null);
  $('page-editor').hidden = true;
  $('pagepage').classList.remove('is-editing');
  for (const id of ['page-body', 'page-meta']) $(id).hidden = false;
  document.querySelector('#pagepage .page-bar').hidden = false;
  $('ed-text').value = '';
  $('ed-view').innerHTML = '';
  if (reload) { openPageView(doc.id); refreshArchive(); if (!$('startpage').hidden) loadStart(); }
}

// put text where the cursor is (undo keeps working where the browser supports it)
function insertText(area, text) {
  area.focus();
  if (!document.execCommand || !document.execCommand('insertText', false, text)) {
    area.setRangeText(text, area.selectionStart, area.selectionEnd, 'end');
    area.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

async function uploadAssets(files) {
  for (const file of files) {
    toast(esc(t('ed.upload', { name: file.name })), null, 60000);
    try {
      const res = await fetch(`api/documents/${Edit.doc.id}/asset?name=${encodeURIComponent(file.name || 'bild.png')}`,
        { method: 'POST', credentials: 'same-origin', body: file, headers: { 'X-Client-Id': CLIENT_ID } });
      if (!res.ok) {
        let detail = `${res.status}`;
        try { detail = (await res.json()).detail || detail; } catch { /* keep */ }
        throw new Error(detail);
      }
      const { link } = await res.json();
      const label = (file.name || '').replace(/\.[^.]+$/, '').replace(/[\[\]]/g, '');
      if (Edit.rich && file.type.startsWith('image/')) Edit.rich.image(safeDecode(link), label);
      else if (Edit.rich) Edit.rich.link(link);
      else insertText($('ed-text'), `${file.type.startsWith('image/') ? '!' : ''}[${label}](${link})\n`);
      $('toast').hidden = true;
    } catch (e) { toast(esc(errText(e)), null, 20000); }
  }
}

function initEdit() {
  const area = $('ed-text');
  $('page-edit').addEventListener('click', startEdit);
  $('ed-save').addEventListener('click', saveEdit);
  $('ed-done').addEventListener('click', async () => { if (await saveEdit()) endEdit(true); });
  $('ed-cancel').addEventListener('click', () => {
    if (Edit.dirty() && !confirm(t('ed.discard'))) return;
    endEdit(true);
  });
  $('ed-preview').addEventListener('click', () => {
    Edit.preview = !Edit.preview;
    store.set('ed.preview', Edit.preview);
    paintEdit();
    paintEditView();
  });
  area.addEventListener('input', () => { paintEdit(); paintEditView(); });
  area.addEventListener('scroll', syncEditView, { passive: true });
  document.querySelectorAll('.zoom__range').forEach(r => {
    r.addEventListener('input', () => setView({ zoom: r.value }));
    r.addEventListener('dblclick', () => setView({ zoom: 100 }));
  });
  document.querySelectorAll('.width__range').forEach(r => {
    r.addEventListener('input', () => setView({ width: r.value }));
    r.addEventListener('dblclick', () => setView({ width: 85 }));
  });
  setView({}, false);
  area.addEventListener('keydown', ev => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); saveEdit(); }
    else if (ev.key === 'Tab' && !ev.shiftKey && !ev.metaKey && !ev.ctrlKey && !ev.altKey) { ev.preventDefault(); insertText(area, '  '); }
  });
  area.addEventListener('paste', ev => {
    const files = [...(ev.clipboardData?.files || [])];
    if (files.length) { ev.preventDefault(); uploadAssets(files); }
  });
  area.addEventListener('dragover', ev => { if (ev.dataTransfer?.types.includes('Files')) ev.preventDefault(); });
  area.addEventListener('drop', ev => {
    const files = [...(ev.dataTransfer?.files || [])];
    if (files.length) { ev.preventDefault(); uploadAssets(files); }
  });
  $('ed-mode-source').addEventListener('click', () => setEditMode('source'));
  $('ed-mode-rich').addEventListener('click', () => setEditMode('rich'));
  $('ed-tools').addEventListener('mousedown', ev => { if (ev.target.closest('.ed-tool')) ev.preventDefault(); });   // keep the cursor in the text
  $('ed-tools').addEventListener('click', async ev => {
    const tool = ev.target.closest('.ed-tool')?.dataset.tool;
    if (!tool || !Edit.rich) return;
    if (tool === 'image') { $('ed-file').click(); return; }
    if (tool === 'link') {
      const current = Edit.rich.linkHref();          // in a link: change or remove it
      const v = await ask({ title: t(current ? 'link.edit' : 'link.title'), text: current ? t('link.hint') : '',
        ok: t(current ? 'link.save' : 'link.ok'), fields: [{ key: 'url', label: t('link.url'), value: current, placeholder: 'https://' }] });
      if (v && Edit.rich && (v.url || current)) Edit.rich.link(v.url);
      return;
    }
    if (tool === 'task') Edit.rich.task(); else Edit.rich.run(tool);
  });
  $('ed-file').addEventListener('change', ev => {
    const files = [...ev.target.files];
    ev.target.value = '';
    if (files.length) uploadAssets(files);
  });
  const richBox = $('ed-rich');
  richBox.addEventListener('keydown', ev => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 's') { ev.preventDefault(); saveEdit(); }
  });
  richBox.addEventListener('paste', ev => {
    const files = [...(ev.clipboardData?.files || [])];
    if (files.length) { ev.preventDefault(); ev.stopPropagation(); uploadAssets(files); }
  }, true);
  richBox.addEventListener('drop', ev => {
    const files = [...(ev.dataTransfer?.files || [])];
    if (files.length) { ev.preventDefault(); ev.stopPropagation(); uploadAssets(files); }
  }, true);
  addEventListener('beforeunload', ev => { if (Edit.dirty()) { ev.preventDefault(); ev.returnValue = ''; } });
  addEventListener('pagehide', () => {
    if (Edit.on) fetch(`api/documents/${Edit.doc.id}/lock`, { method: 'DELETE', credentials: 'same-origin', keepalive: true }).catch(() => null);
  });
  $('btn-new').addEventListener('click', newPage);
  $('start-new').addEventListener('click', newPage);
}

// ------------------------------------------------- start page and pins

// a pin holds on to the fixed id of a page; a PDF has none, so to its content
const pinKey = doc => (doc.sha256.startsWith(doc.id) ? doc.sha256 : doc.id);
const isPinned = doc => !!doc && State.pins.some(p => p.pin === pinKey(doc));

async function loadPins() {
  State.pins = (await api('me/pins')).items;
  paintPin($('pv-pin'), State.selected);
  paintPin($('page-pin'), Page.doc);
}

function paintPin(btn, doc) {
  const on = isPinned(doc);
  btn.textContent = on ? '★' : '☆';
  btn.setAttribute('aria-pressed', on);
  btn.title = t(on ? 'pin.off' : 'pin.on');
  btn.setAttribute('aria-label', btn.title);
}

async function togglePin(doc, quiet = false) {
  const pinned = !isPinned(doc);
  try {
    await api(`documents/${doc.id}/pin`, { method: 'PUT', body: JSON.stringify({ pinned }) });
    await loadPins();
  } catch (e) { toast(esc(errText(e))); return; }
  if (!$('startpage').hidden) loadStart();
  if (!quiet) {
    toast(esc(t(pinned ? 'pin.done' : 'pin.undone', { title: doc.title })),
      { label: t('pin.undo'), run: () => togglePin(doc, true) });
  }
}

// a page opens in the reading view, a PDF in the archive with its preview
function openDoc(doc) {
  if (doc.ext === 'md') { location.hash = '#/seite/' + doc.id; return; }
  location.hash = '#/';
  openPreview(doc);
}

function startCard(doc, withDate) {
  const card = document.createElement('div');
  card.className = 'start-card';
  card.style.setProperty('--stripe', areaColor(doc.area));
  const place = [areaLabel(doc.area), ...(doc.folder ? doc.folder.split('/') : [])].join(' › ');
  const when = withDate && doc.changed ? t('start.changed', { d: formatDate(doc.changed.slice(0, 10)) }) : '';
  card.innerHTML =
    `<a class="start-card__link" href="${doc.ext === 'md' ? '#/seite/' + esc(doc.id) : '#/'}">` +
      `<span class="start-card__title"><span class="doc-kind doc-kind--${esc(doc.ext)}">${doc.ext === 'md' ? '¶' : 'PDF'}</span>${esc(doc.title)}</span>` +
      `<span class="start-card__sub"><span class="area-dot" style="--dot:${areaColor(doc.area)}"></span>${esc(place)}</span>` +
      (when ? `<span class="start-card__when">${esc(when)}</span>` : '') +
    `</a>` +
    `<button type="button" class="fd-button fd-button--transparent pin-btn start-card__pin"></button>`;
  card.querySelector('.start-card__link').addEventListener('click', ev => { ev.preventDefault(); openDoc(doc); });
  const pin = card.querySelector('.start-card__pin');
  paintPin(pin, doc);
  pin.addEventListener('click', () => togglePin(doc));
  return card;
}

let startToken = 0;
async function loadStart() {
  const token = ++startToken;
  document.title = 'Wissen!';
  let pins, recent;
  try {
    [pins, recent] = await Promise.all([api('me/pins'), api('documents?recursive=true&sort=changed&desc=true&limit=8')]);
  } catch { return; }
  if (token !== startToken) return;
  State.pins = pins.items;
  const box = $('start-pins');
  box.innerHTML = '';
  State.pins.forEach(doc => {
    const card = startCard(doc, false);
    card.draggable = State.pins.length > 1;
    card.dataset.id = doc.id;
    if (card.draggable) card.title = t('pins.drag');
    box.appendChild(card);
  });
  $('start-nopins').hidden = State.pins.length > 0;
  const list = $('start-recent');
  list.innerHTML = '';
  recent.items.forEach(doc => list.appendChild(startCard(doc, true)));
  $('start-norecent').hidden = recent.items.length > 0;
  paintHero();
  paintStartAreas();
}

// the coloured head of the start page: date, greeting, one field for search and questions, a few numbers
function paintHero() {
  const now = new Date();
  $('sh-date').textContent = now.toLocaleDateString(LANG, { weekday: 'long', day: 'numeric', month: 'long' });
  const name = State.me ? String(State.me.display_name || State.me.name || '').trim().split(/\s+/)[0] : '';
  const h = now.getHours();
  $('sh-title').textContent = name ? t(h < 11 ? 'sh.morning' : h < 18 ? 'sh.day' : 'sh.evening', { name }) : t('sh.hello');
  $('sh-q').placeholder = t(State.status && State.status.ask ? 'sh.ph.ask' : 'sh.ph.search');
  const s = State.status;
  const fmt = n => Number(n).toLocaleString(LANG);
  const stats = [];
  if (s && s.total != null) stats.push(`<a class="lk-stat" href="#/"><b>${fmt(s.total)}</b>${esc(t('sh.docs'))}</a>`);
  if (s && s.inbox) stats.push(`<a class="lk-stat" href="#/eingang"><b>${fmt(s.inbox)}</b>${esc(t('sh.inbox'))}</a>`);
  if (State.pins.length) stats.push(`<span class="lk-stat"><b>${fmt(State.pins.length)}</b>${esc(t('sh.pins'))}</span>`);
  $('sh-stats').innerHTML = stats.join('');
}

// one tile per area: a click shows the archive of just that area
function paintStartAreas() {
  const box = $('start-areas');
  box.innerHTML = '';
  $('start-areasec').hidden = State.areas.length < 2;
  for (const area of State.areas) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'lk-tile';
    tile.style.setProperty('--tile', areaColor(area.name));
    const label = areaLabel(area.name);
    tile.innerHTML = `<span class="lk-tile__dot">${esc(label.slice(0, 1).toUpperCase())}</span>` +
      `<span><b>${esc(label)}</b>` + (area.count != null ? `<small>${esc(t('start.area.n', { n: Number(area.count).toLocaleString(LANG) }))}</small>` : '') + `</span>`;
    tile.addEventListener('click', () => {
      State.active = new Set([area.name]);
      store.set('areas', [...State.active]);
      renderChips();
      loadTree();
      location.hash = '#/';
      selectFolder('');
    });
    box.appendChild(tile);
  }
}

function heroSearch(ev) {
  ev.preventDefault();
  const q = $('sh-q').value.trim();
  if (!q) return;
  $('sh-q').value = '';
  location.hash = '#/';
  $('search').value = q;
  State.query = q;
  paintAskButton();
  loadDocs();
  if (canAsk(q)) askArchive();
}

// ------------------------------------------------- document menu (⋯)

function docMenu(anchor, doc) {
  document.querySelector('.fo-menu')?.remove();
  const menu = document.createElement('div');
  menu.className = 'fo-menu';
  menu.setAttribute('role', 'menu');
  const url = `api/documents/${doc.id}/file`;
  menu.innerHTML =
    `<a role="menuitem" href="${esc(doc.ext === 'md' ? '#/seite/' + doc.id : url)}"${doc.ext === 'md' ? '' : ' target="_blank" rel="noopener"'}>${esc(t('dm.open'))}</a>` +
    `<a role="menuitem" href="${esc(url)}?download=true">${esc(t('dm.download'))}</a>` +
    `<button type="button" role="menuitem" data-k="folder">${esc(t('dm.folder'))}</button>` +
    `<button type="button" role="menuitem" data-k="pin">${esc(t(isPinned(doc) ? 'pin.off' : 'pin.on'))}</button>` +
    `<button type="button" role="menuitem" data-k="qr">${esc(t('qr.title'))}</button>` +
    (doc.ext === 'pdf' && canWrite(doc) && State.status && State.status.ask
      ? `<button type="button" role="menuitem" data-k="cheat">${esc(t('cs.menu'))}</button>` : '') +
    (State.status && State.status.vikunja && State.status.ask
      ? `<button type="button" role="menuitem" data-k="maint">${esc(t('mt.menu'))}</button>` : '') +
    (doc.ext === 'md' ? `<button type="button" role="menuitem" data-k="versions">${esc(t('ver.menu'))}</button>` : '') +
    (canWrite(doc) ? (doc.ext === 'md' ? `<button type="button" role="menuitem" data-k="edit">${esc(t('dm.editpage'))}</button>` : '') +
      `<button type="button" role="menuitem" data-k="rename">${esc(t('dm.rename'))}</button>` +
      `<button type="button" role="menuitem" data-k="move">${esc(t('dm.move'))}</button>` +
      `<button type="button" role="menuitem" data-k="trash">${esc(t('dm.trash'))}</button>` : '');
  document.body.appendChild(menu);
  const r = anchor.getBoundingClientRect();
  menu.style.left = Math.max(8, Math.min(r.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8)) + 'px';
  menu.style.top = (r.bottom + 4 + menu.offsetHeight > innerHeight ? r.top - menu.offsetHeight - 4 : r.bottom + 4) + 'px';
  const close = ev => { if (!menu.contains(ev.target)) { menu.remove(); removeEventListener('pointerdown', close, true); } };
  addEventListener('pointerdown', close, true);
  menu.addEventListener('click', ev => {
    const el = ev.target.closest('[role=menuitem]');
    if (!el) return;
    menu.remove();
    removeEventListener('pointerdown', close, true);
    const k = el.dataset.k;
    if (k === 'pin') togglePin(doc);
    if (k === 'qr') openQr(doc);
    if (k === 'cheat') makeCheatsheet(doc);
    if (k === 'maint') openMaintenance(doc);
    if (k === 'edit') {
      if (Page.doc && Page.doc.id === doc.id && !$('pagepage').hidden) startEdit();
      else { Edit.auto = doc.id; location.hash = '#/seite/' + doc.id; }
    }
    if (k === 'versions') openVersions(doc);
    if (k === 'rename') renameDoc(doc);
    if (k === 'move') moveDoc(doc);
    if (k === 'trash') trashDoc(doc);
    if (k === 'folder') {
      selectFolder(doc.folder || '');
      setTimeout(() => document.querySelector('.tree-row.is-selected')?.scrollIntoView({ block: 'nearest' }), 300);
    }
  });
}



// ------------------------------------------------- folders: new, rename, move, delete
// A folder lives in one or more areas (the tree merges them). Every change is made in one area;
// where a folder exists in several writable ones, the dialog asks which.

function findNode(path, node = treeData) {
  if (!node) return null;
  if (node.path === path) return node;
  for (const c of node.children) { const hit = findNode(path, c); if (hit) return hit; }
  return null;
}

// the writable areas a folder can be changed in (for the top row: every writable area shown)
function folderAreas(node) {
  const w = writeAreas().map(a => a.name).filter(a => State.active.has(a));
  return node && node.path ? w.filter(a => node.areas.includes(a)) : w;
}

const areaField = (key, label, names, value) => names.length > 1
  ? [{ key, label, value: value || names[0], options: names.map(n => ({ value: n, label: areaLabel(n) })) }] : [];

const folderWhere = path => path ? path.split('/').join(' › ') : t('tree.root');

function folderList() {
  let dl = $('fm-folders');
  if (!dl) { dl = document.createElement('datalist'); dl.id = 'fm-folders'; document.body.appendChild(dl); }
  const paths = [];
  const walk = n => n.children.forEach(c => { paths.push(c.path); walk(c); });
  if (treeData) walk(treeData);
  dl.innerHTML = paths.map(p => `<option value="${esc(p)}"></option>`).join('');
  return 'fm-folders';
}

// after a rename or move: the selection and the opened folders follow
function followFolder(from, to) {
  const swap = p => (p === from ? to : p.startsWith(from + '/') ? to + p.slice(from.length) : p);
  State.open = new Set([...State.open].map(swap));
  if (State.folder === from || State.folder.startsWith(from + '/')) {
    State.folder = swap(State.folder);
    store.set('folder', State.folder);
  }
  openAncestors(to);
  saveOpen();
}

async function newFolder(parent = '') {
  const areas = folderAreas(findNode(parent) || { path: '' });
  if (!areas.length) return;
  const fields = [...areaField('area', t('new.area'), areas), { key: 'name', label: t('fm.name'), placeholder: t('fm.name.ph') }];
  const done = await ask({ title: parent ? t('fm.sub') : t('fm.new'), text: t('fm.in', { where: folderWhere(parent) }),
    ok: t('fm.ok.new'), fields,
    run: v => api('folders', { method: 'POST', body: JSON.stringify({ area: v.area || areas[0],
      folder: [parent, v.name].filter(Boolean).join('/') }) }) });
  if (!done) return;
  toast(esc(t('fm.made', { folder: folderWhere(done.folder) })));
  openAncestors(done.folder);
  selectFolder(done.folder);
  loadTree().catch(() => null);
}

async function renameFolder(node) {
  const areas = folderAreas(node);
  if (!areas.length) return;
  const parent = node.path.includes('/') ? node.path.slice(0, node.path.lastIndexOf('/')) : '';
  const fields = [...areaField('area', t('new.area'), areas), { key: 'name', label: t('fm.name'), value: node.name }];
  const done = await ask({ title: `${t('fm.rename')}: ${node.name}`, ok: t('fm.ok.rename'), fields,
    run: v => api('folders/move', { method: 'POST', body: JSON.stringify({ area: v.area || areas[0],
      folder: node.path, to_folder: [parent, v.name].filter(Boolean).join('/') }) }) });
  if (!done) return;
  folderDone(node.path, done);
}

async function moveFolder(node) {
  const areas = folderAreas(node);
  if (!areas.length) return;
  const targets = writeAreas().map(a => a.name);
  const fields = [...areaField('area', t('new.area'), areas),
    ...areaField('to_area', t('fm.toarea'), targets, areas[0]),
    { key: 'to', label: t('fm.to'), value: node.path, placeholder: t('fm.to.ph'), list: folderList() }];
  const done = await ask({ title: `${t('fm.move')}: ${node.name}`, text: t('fm.move.text'), ok: t('fm.ok.move'), fields,
    run: v => api('folders/move', { method: 'POST', body: JSON.stringify({ area: v.area || areas[0],
      folder: node.path, to_area: v.to_area || v.area || areas[0], to_folder: v.to }) }) });
  if (!done) return;
  folderDone(node.path, done);
}

function folderDone(from, done) {
  const key = done.moved === 1 ? 'fm.moved.one' : done.moved ? 'fm.moved' : 'fm.moved.none';
  toast(esc(t(key, { folder: folderWhere(done.folder), n: done.moved }) + linksNote(done)));
  followFolder(from, done.folder);
  refreshArchive();
}

async function deleteFolder(node) {
  const areas = folderAreas(node);
  if (!areas.length) return;
  const done = await ask({ title: t('fm.del.title'), text: t('fm.del.text', { folder: folderWhere(node.path) }),
    ok: t('fm.ok.delete'), fields: areaField('area', t('new.area'), areas),
    run: v => api(`folders?area=${encodeURIComponent(v.area || areas[0])}&folder=${encodeURIComponent(node.path)}`,
      { method: 'DELETE' }) });
  if (!done) return;
  toast(esc(t('fm.deleted', { folder: folderWhere(node.path) })));
  State.open.delete(node.path);
  if (State.folder === node.path || State.folder.startsWith(node.path + '/')) {
    selectFolder(node.path.includes('/') ? node.path.slice(0, node.path.lastIndexOf('/')) : '');
  }
  loadTree().catch(() => null);
}

// right click (or a long press) on a folder; returns false where there is nothing to offer
function folderMenu(x, y, node) {
  const areas = folderAreas(node);
  if (!areas.length) return false;
  document.querySelector('.fo-menu')?.remove();
  const menu = document.createElement('div');
  menu.className = 'fo-menu';
  menu.setAttribute('role', 'menu');
  menu.setAttribute('aria-label', t('fm.menu'));
  const item = (k, label, extra = '') => `<button type="button" role="menuitem" data-k="${k}"${extra}>${esc(label)}</button>`;
  menu.innerHTML = item('sub', node.path ? t('fm.sub') : t('fm.new')) + item('page', t('fm.page')) +
    (node.path ? item('rename', t('fm.rename')) + item('move', t('fm.move')) +
      item('delete', t('fm.delete'), node.count ? ` disabled title="${esc(t('fm.del.full', { folder: node.name }))}"` : '') : '');
  document.body.appendChild(menu);
  menu.style.left = Math.max(8, Math.min(x, innerWidth - menu.offsetWidth - 8)) + 'px';
  menu.style.top = Math.max(8, Math.min(y, innerHeight - menu.offsetHeight - 8)) + 'px';
  const close = () => { menu.remove(); removeEventListener('pointerdown', outside, true); removeEventListener('keydown', esc_, true); };
  const outside = ev => { if (!menu.contains(ev.target)) close(); };
  const esc_ = ev => { if (ev.key === 'Escape') close(); };
  addEventListener('pointerdown', outside, true);
  addEventListener('keydown', esc_, true);
  menu.addEventListener('click', ev => {
    const el = ev.target.closest('[role=menuitem]');
    if (!el || el.disabled) return;
    close();
    const k = el.dataset.k;
    if (k === 'sub') newFolder(node.path);
    if (k === 'page') newPage({ folder: node.path, area: areas[0] });
    if (k === 'rename') renameFolder(node);
    if (k === 'move') moveFolder(node);
    if (k === 'delete') deleteFolder(node);
  });
  menu.querySelector('button:not(:disabled)')?.focus();
  return true;
}

// touch: holding a finger on an element opens what a right click would (iPad, iPhone)
function longPress(el, fire) {
  let timer = null, start = null, fired = false;
  const cancel = () => { clearTimeout(timer); timer = null; };
  el.addEventListener('pointerdown', ev => {
    if (ev.pointerType === 'mouse') return;
    fired = false;
    start = [ev.clientX, ev.clientY];
    timer = setTimeout(() => { timer = null; fired = true; fire(start[0], start[1]); }, 550);
  });
  el.addEventListener('pointermove', ev => {
    if (timer && Math.hypot(ev.clientX - start[0], ev.clientY - start[1]) > 10) cancel();
  });
  el.addEventListener('pointerup', cancel);
  el.addEventListener('pointercancel', cancel);
  // the finger lifting after a long press is no click on the folder
  el.addEventListener('click', ev => { if (fired) { fired = false; ev.stopImmediatePropagation(); } }, true);
}

// ------------------------------------------------------------ a task for the AI
// On a page: "Rechtschreibung", "fasse zusammen", "setze den Betrag der Rechnung vom März auf 120 €".
// The AI only proposes – the new page text as a comparison, changed fields in Ordnung! with the
// value before and after. Stored is only what the person confirms; the page text before goes to
// the versions, the fields can be put back with "Rückgängig". On a PDF the AI only answers.

const aiFor = doc => !!doc && ((State.status || {}).ai_areas || []).includes(doc.area);

// the status may arrive after the page or PDF is open – and the AI may be switched on or off meanwhile
function paintAiButtons() {
  $('page-ai').hidden = !aiFor(Page.doc);
  $('pdf-ai').hidden = !aiFor(Reader.doc);
}
const KT = { doc: null, proposal: null, busy: false };

function openAiTask(doc) {
  KT.doc = doc;
  KT.proposal = null;
  const pdf = doc.ext !== 'md';
  $('kt-title').textContent = t(pdf ? 'kt.titlePdf' : 'kt.title', { title: doc.title });
  $('kt-intro').textContent = t(pdf ? 'kt.introPdf' : canWrite(doc) ? 'kt.intro' : 'kt.introRead');
  $('kt-task').placeholder = t(pdf ? 'kt.phPdf' : 'kt.ph');
  $('kt-result').hidden = true;
  $('kt-apply').hidden = true;
  $('kt-msg').textContent = '';
  $('kt-busy').textContent = '';
  $('kt-dlg').showModal();
  $('kt-task').focus();
}

async function runAiTask() {
  const task = $('kt-task').value.trim();
  if (!task || KT.busy) return;
  KT.busy = true;
  $('kt-go').disabled = true;
  $('kt-apply').hidden = true;
  $('kt-result').hidden = true;
  $('kt-msg').textContent = '';
  $('kt-busy').textContent = t('kt.busy');
  try {
    KT.proposal = await api(`documents/${KT.doc.id}/auftrag`, { method: 'POST', body: JSON.stringify({ auftrag: task }) });
    KT.task = task;
    paintAiTask();
  } catch (e) {
    setMsg($('kt-msg'), errText(e), false);
  } finally {
    KT.busy = false;
    $('kt-go').disabled = false;
    $('kt-busy').textContent = '';
  }
}

function paintAiTask() {
  const p = KT.proposal;
  $('kt-answer').textContent = p.antwort || '';
  $('kt-answer').hidden = !p.antwort;
  const withText = p.text != null && !!p.diff;
  $('kt-diff-box').hidden = !withText;
  $('kt-text-on').checked = true;
  $('kt-diff').innerHTML = withText ? diffHtml(p.diff) : '';
  const fields = p.felder || [];
  $('kt-fields-box').hidden = !fields.length;
  $('kt-fields').innerHTML = fields.length ? `<thead><tr><th></th><th>${esc(t('ord.doc'))}</th><th>${esc(t('kt.field'))}</th>` +
    `<th>${esc(t('kt.before'))}</th><th>${esc(t('kt.after'))}</th></tr></thead><tbody>` +
    fields.map((f, i) => `<tr><td><input type="checkbox" class="kt-on" data-i="${i}" checked aria-label="${esc(t('kt.take'))}"></td>` +
      `<td>${esc(f.titel)}${f.datum ? ` <span class="kt-date">${esc(ordDate(f.datum))}</span>` : ''}</td><td>${esc(f.label)}</td>` +
      `<td class="kt-old">${esc(ordPlain(f.alt, f.typ)) || '–'}</td><td class="kt-new">${esc(ordPlain(f.neu, f.typ)) || esc(t('ord.emptyValue'))}</td></tr>`).join('') +
    '</tbody>' : '';
  const notes = [];
  if ((p.ohne || []).length) notes.push(t('kt.missing', { names: p.ohne.join(', ') }));
  if (!withText && !fields.length && !p.nur_fragen) notes.push(t('kt.nothing'));
  if (p.model) notes.push(p.cost ? t('kt.cost', { model: p.model, cost: p.cost.toLocaleString(LANG, { style: 'currency', currency: 'USD', maximumFractionDigits: 4 }) }) : p.model);
  $('kt-cost').textContent = notes.join(' · ');
  $('kt-result').hidden = false;
  $('kt-apply').hidden = !(withText || fields.length);
}

async function applyAiTask() {
  const p = KT.proposal, doc = KT.doc;
  if (!p) return;
  const text = p.text != null && p.diff && $('kt-text-on').checked ? p.text : null;
  const felder = [...$('kt-fields').querySelectorAll('.kt-on:checked')].map(b => p.felder[b.dataset.i])
    .map(f => ({ dok: f.dok, feld: f.feld, wert: f.neu, typ: f.typ, titel: f.titel, label: f.label }));
  if (text == null && !felder.length) { setMsg($('kt-msg'), t('kt.noneChosen'), false); return; }
  $('kt-apply').disabled = true;
  try {
    const r = await api(`documents/${doc.id}/auftrag/anwenden`, { method: 'POST',
      body: JSON.stringify({ auftrag: KT.task || '', text, base_version: p.version, felder }) });
    $('kt-dlg').close();
    const parts = [];
    if (text != null) parts.push(t('kt.savedText'));
    if ((r.felder || []).length) parts.push(t(r.felder.length === 1 ? 'kt.savedField' : 'kt.savedFields', { n: r.felder.length }));
    toast(esc(parts.join(' ')), (r.felder || []).length ? { label: t('ord.undo'), run: undoOrdnung } : null, 15000);
    if (text != null) afterChange(doc);
    else document.querySelectorAll('figure.ord-block').forEach(fig => reloadOrdnung(fig));
  } catch (e) {
    setMsg($('kt-msg'), errText(e), false);
  } finally { $('kt-apply').disabled = false; }
}

function initAiTask() {
  $('kt-go').addEventListener('click', runAiTask);
  $('kt-apply').addEventListener('click', applyAiTask);
  $('kt-task').addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); runAiTask(); }
  });
}

// ------------------------------------------------------------ cheat sheet
// The AI reads a manual and writes "<Titel> – Spickzettel" next to it: maintenance, error codes,
// spare parts, values – each with a link that opens the reader at the page.

let cheatBusy = false;

async function makeCheatsheet(doc) {
  if (cheatBusy) return;
  cheatBusy = true;
  toast(esc(t('cs.busy', { title: doc.title })), null, 120000);
  try {
    const page = await api(`documents/${doc.id}/cheatsheet`, { method: 'POST' });
    $('toast').hidden = true;
    refreshArchive();
    location.hash = '#/seite/' + page.id;
  } catch (e) {
    toast(esc(errText(e)), null, 15000);
  } finally { cheatBusy = false; }
}

// --------------------------------------------------------------- vikunja
// Maintenance from a manual: the AI lists the recurring work, the person picks and adjusts it,
// then the tasks go to the chosen Vikunja project – repeating, with a link back here.

const UNITS = [['d', 1], ['w', 7], ['m', 30], ['y', 365]];

function splitDays(days) {
  // 365 → 1 year, 91 → 3 months, 14 → 2 weeks, 10 → 10 days
  if (!days) return [0, 'm'];
  if (days % 365 === 0) return [days / 365, 'y'];
  if (days < 60 && days % 7 === 0) return [days / 7, 'w'];
  const months = days / 30.4;
  if (days >= 28 && Math.abs(months - Math.round(months)) < 0.1) return [Math.round(months), 'm'];
  return [days, 'd'];
}

const toDays = (n, unit) => Math.round(Number(n) * (unit === 'm' ? 30.4 : UNITS.find(x => x[0] === unit)[1]));

async function openMaintenance(doc) {
  const dlg = $('mt-dlg');
  $('mt-title').textContent = t('mt.title', { title: doc.title });
  $('mt-intro').textContent = t('mt.busy');
  $('mt-list').innerHTML = '';
  $('mt-msg').textContent = '';
  $('mt-create').disabled = true;
  dlg.showModal();
  let tasks;
  try { tasks = (await api(`documents/${doc.id}/maintenance`, { method: 'POST' })).tasks; }
  catch (e) { $('mt-intro').textContent = errText(e); return; }
  if (!tasks.length) { $('mt-intro').textContent = t('mt.none'); return; }
  $('mt-intro').textContent = t('mt.intro');
  const today = new Date();
  for (const [i, task] of tasks.entries()) {
    const [n, unit] = splitDays(task.every_days);
    const due = new Date(today.getTime() + (task.every_days || 0) * 86400000).toISOString().slice(0, 10);
    const row = document.createElement('div');
    row.className = 'mt-row';
    row.innerHTML =
      `<input type="checkbox" class="mt-on" checked aria-label="${esc(task.title)}">` +
      `<div class="mt-main"><input class="fd-input mt-titlein" value="${esc(task.title)}">` +
      (task.note ? `<div class="mt-note">${esc(task.note)}${task.page ? ` (S. ${task.page})` : ''}</div>` : '') + `</div>` +
      `<label class="mt-every">${esc(t('mt.every'))} <input class="fd-input mt-n" type="number" min="1" value="${n || ''}" placeholder="–">` +
      `<select class="fd-input mt-unit">${UNITS.map(([u]) => `<option value="${u}"${u === unit ? ' selected' : ''}>${esc(t('mt.u.' + u))}</option>`).join('')}</select></label>` +
      `<label class="mt-due">${esc(t('mt.first'))} <input class="fd-input mt-date" type="date" value="${task.every_days ? due : ''}"></label>`;
    row.dataset.i = i;
    $('mt-list').appendChild(row);
  }
  $('mt-create').disabled = false;
  $('mt-create').onclick = async () => {
    const chosen = [...$('mt-list').querySelectorAll('.mt-row')].filter(r => r.querySelector('.mt-on').checked).map(r => {
      const task = tasks[Number(r.dataset.i)];
      const n = r.querySelector('.mt-n').value;
      return { title: r.querySelector('.mt-titlein').value.trim(), note: task.note, page: task.page,
        every_days: n ? toDays(n, r.querySelector('.mt-unit').value) : null, due: r.querySelector('.mt-date').value || null };
    }).filter(x => x.title);
    if (!chosen.length) return;
    $('mt-create').disabled = true;
    try {
      const link = `${location.origin}${location.pathname}#/dokument/${doc.id}`;
      const r = await api(`documents/${doc.id}/maintenance/create`, { method: 'POST', body: JSON.stringify({ tasks: chosen, link }) });
      if (r.failed.length) setMsg($('mt-msg'), r.failed.map(f => `${f.title}: ${errText(new Error(f.error))}`).join(' · '), false);
      if (r.created.length) {
        if (!r.failed.length) dlg.close();
        toast(esc(t('mt.done', { n: r.created.length })), { label: t('mt.open'), run: () => window.open(r.created[0].url, '_blank', 'noopener') });
      }
    } catch (e) { setMsg($('mt-msg'), errText(e), false); }
    finally { $('mt-create').disabled = false; }
  };
}

// ------------------------------------------------------- Fristen & Verträge
// The rubric "Fristen": what is due (cancel by, contract end, bills, warranty) and the contracts and
// insurances with their yearly cost, per household. The data are the contract fields at the
// documents in Ordnung!; Wissen! asks for them as the person signed in, so everybody sees only
// what they may read there, and stores only where they may write there.

const Fr = { tab: 'fristen', data: null, hh: null, ready: false };
const frMoney = v => Number(v).toLocaleString(LANG, { style: 'currency', currency: 'EUR' });
const frArea = a => (Fr.data && Fr.data.bereiche && Fr.data.bereiche[a]) || a;
const frLink = () => ((Fr.data && Fr.data.link) || '').replace(/\/$/, '');

function frDays(n) {
  if (n === 0) return t('fr.today');
  if (n === 1) return t('fr.tomorrow');
  return n < 0 ? t('fr.overdue', { n: -n }) : t('fr.inDays', { n });
}

function frDoc(id, title) {
  const link = frLink();
  return link ? `<a class="fd-link" href="${esc(link)}/#/dok/${encodeURIComponent(id)}" target="_blank" rel="noopener" title="${esc(t('fr.inOrdnung'))}">${esc(title)}</a>`
    : esc(title);
}

function initFristen() {
  $('fr-days').value = store.get('fristenTage', '180');
  $('fr-days').addEventListener('change', () => { store.set('fristenTage', $('fr-days').value); loadFristen(); });
  $('fr-hh').addEventListener('click', () => { const c = $('fr-hh-card'); c.hidden = !c.hidden; if (!c.hidden) renderHaushalte(); });
  $('fr-hh-add').addEventListener('click', () => { Fr.hh.haushalte.push({ name: '', areas: [] }); renderHaushalte(); });
  $('fr-hh-save').addEventListener('click', saveHaushalte);
  $('vt-ai').addEventListener('click', vtAI);
  $('vt-save').addEventListener('click', vtSave);
  $('vt-none').addEventListener('click', vtNone);
  $('vt-cancel').addEventListener('click', () => $('vt-dlg').close());
}

function paintFristenButton() {
  const on = !!(State.status && State.status.ordnung);
  $('btn-fristen').hidden = !on;
}

// the tabs that show one kind of contract, with the folders of that kind that have no data yet
const FR_KINDS = ['versicherungen', 'kommunikation', 'energie'];

async function openFristen(tab) {
  Fr.tab = ['fristen', ...FR_KINDS, 'vertraege'].includes(tab) ? tab : 'fristen';
  document.querySelectorAll('.fr-tab').forEach(a => a.classList.toggle('is-active', a.dataset.tab === Fr.tab));
  $('fr-days').hidden = Fr.tab !== 'fristen';
  // households can be set by whoever is an administrator in Ordnung!
  if (!Fr.hh) {
    try { Fr.hh = await api('haushalte'); } catch { Fr.hh = {}; }
  }
  $('fr-hh').hidden = !Fr.hh.haushalte;
  loadFristen();
}

async function loadFristen() {
  const box = $('fr-content');
  box.innerHTML = `<p class="start-hint">${esc(t('fr.loading'))}</p>`;
  $('fr-intro').textContent = t({ fristen: 'fr.intro.fristen', versicherungen: 'fr.intro.vers', kommunikation: 'fr.intro.komm',
    energie: 'fr.intro.energie', vertraege: 'fr.intro.vertr' }[Fr.tab]);
  try {
    if (Fr.tab === 'fristen') {
      Fr.data = await api('fristen?tage=' + encodeURIComponent($('fr-days').value));
      box.innerHTML = Fr.data.gruppen.map(renderFristenGroup).join('') || `<p class="start-hint">${esc(t('fr.none'))}</p>`;
    } else {
      Fr.data = await api('vertraege' + (FR_KINDS.includes(Fr.tab) ? '?nur=' + Fr.tab : ''));
      box.innerHTML = (Fr.data.gruppen.map(renderVertragGroup).join('') || `<p class="start-hint">${esc(t('fr.none'))}</p>`) +
        renderHiddenFolders(Fr.data.kein_vertrag || []);
      box.querySelectorAll('[data-vt]').forEach(b => b.addEventListener('click', () => openVertrag(JSON.parse(b.dataset.vt))));
      box.querySelectorAll('[data-unhide]').forEach(b => b.addEventListener('click', async () => {
        try {
          await api('vertraege/ordner', { method: 'POST', body: JSON.stringify({ ...JSON.parse(b.dataset.unhide), kein_vertrag: false }) });
          loadFristen();
        } catch (e) { toast(esc(errText(e))); }
      }));
    }
  } catch (e) {
    box.innerHTML = `<p class="form-msg is-error fr-error">${esc(errText(e))}</p>`;
  }
}

function frWhat(x) {
  const kind = t('fr.art.' + x.art);
  const who = [x.anbieter, x.sparte || x.artikel].filter(Boolean).join(' · ');
  let extra = '';
  if (x.art === 'kuendigung') extra = t('fr.renews', { date: formatDate(x.termin) });
  if (x.art === 'zahlung' && x.betrag) extra = frMoney(x.betrag);
  return `<b>${esc(kind)}</b>${who ? ' – ' + esc(who) : ''}${extra ? `<div class="fr-sub">${esc(extra)}</div>` : ''}`;
}

function renderFristenGroup(g) {
  const rows = g.fristen.map(x => `<tr class="fd-table__row${x.tage < 0 ? ' fr-late' : x.tage <= 7 ? ' fr-soon' : ''}">` +
    `<td class="fd-table__cell fr-when">${esc(formatDate(x.datum))}<div class="fr-sub">${esc(frDays(x.tage))}</div></td>` +
    `<td class="fd-table__cell">${frWhat(x)}</td>` +
    `<td class="fd-table__cell">${frDoc(x.doc.id, x.doc.title)}<div class="fr-sub">${esc(frArea(x.doc.area))} · ${esc(x.doc.folder)}</div></td></tr>`).join('');
  return `<section class="fr-group"><h3 class="fd-title fd-title--h5">${esc(g.name)}</h3>` +
    (rows ? `<div class="fr-wrap"><table class="fd-table fr-table"><tbody class="fd-table__body">${rows}</tbody></table></div>`
          : `<p class="start-hint">${esc(t('fr.groupNone'))}</p>`) + '</section>';
}

function renderVertragGroup(g) {
  const rows = g.vertraege.map(r => {
    const w = r.werte, k = r.kuendigung;
    const ki = r.ki.length ? ` <span class="fr-ki" title="${esc(t('fr.kiHint'))}">${esc(t('fr.ki'))}</span>` : '';
    const beitrag = w.betrag ? `${esc(frMoney(w.betrag))}${w.intervall ? ' ' + esc(t('fr.iv.' + w.intervall)) : ''}` : '–';
    const term = !k ? `<span class="fr-sub">${esc(t('fr.noTerm'))}</span>` : k.fest ? esc(t('fr.endsOn', { date: formatDate(k.termin) }))
      : k.kuendigen_bis ? `${esc(t('fr.cancelBy', { date: formatDate(k.kuendigen_bis) }))}<div class="fr-sub">${esc(t('fr.renews', { date: formatDate(k.termin) }))}</div>`
      : esc(t('fr.renews', { date: formatDate(k.termin) }));
    return `<tr class="fd-table__row"><td class="fd-table__cell"><b>${esc(r.sparte)}</b>${ki}<div class="fr-sub">${esc(frArea(r.area))}</div></td>` +
      `<td class="fd-table__cell">${esc(w.anbieter || '')}${w.vertragsnummer ? `<div class="fr-sub">${esc(w.vertragsnummer)}</div>` : ''}</td>` +
      `<td class="fd-table__cell fr-num">${beitrag}</td>` +
      `<td class="fd-table__cell fr-num">${r.jahresbetrag ? esc(frMoney(r.jahresbetrag)) : '–'}</td>` +
      `<td class="fd-table__cell">${term}</td>` +
      `<td class="fd-table__cell">${frDoc(r.id, r.title)}` +
      (r.writable ? ` <button type="button" class="fd-button fd-button--transparent fr-edit" data-vt="${esc(JSON.stringify({ area: r.area, folder: r.folder, id: r.id }))}">${esc(t('vt.edit'))}</button>` : '') +
      '</td></tr>';
  }).join('');
  const head = `<thead class="fd-table__header"><tr class="fd-table__row"><th class="fd-table__cell">${esc(t('fr.c.sparte'))}</th>` +
    `<th class="fd-table__cell">${esc(t('fr.c.anbieter'))}</th><th class="fd-table__cell fr-num">${esc(t('fr.c.beitrag'))}</th>` +
    `<th class="fd-table__cell fr-num">${esc(t('fr.c.jahr'))}</th><th class="fd-table__cell">${esc(t('fr.c.frist'))}</th>` +
    `<th class="fd-table__cell">${esc(t('fr.c.doc'))}</th></tr></thead>`;
  const foot = g.vertraege.length ? `<tfoot><tr class="fd-table__row"><td class="fd-table__cell" colspan="3"><b>${esc(t('fr.sum'))}</b>` +
    (g.ohne_betrag ? ` <span class="fr-sub">${esc(t('fr.withoutAmount', { n: g.ohne_betrag }))}</span>` : '') +
    `</td><td class="fd-table__cell fr-num"><b>${esc(frMoney(g.summe_jahr))}</b></td><td class="fd-table__cell" colspan="2"></td></tr></tfoot>` : '';
  const gaps = g.luecken.length ? `<div class="fr-gaps"><p class="start-hint">${esc(t({ versicherungen: 'fr.gaps', kommunikation: 'fr.gapsKomm',
    energie: 'fr.gapsEnergie' }[Fr.tab] || 'fr.gaps', { n: g.luecken.length }))}</p><ul>` +
    g.luecken.map(x => `<li><span>${esc(frArea(x.area))} · ${esc(x.folder)}</span>` +
      (x.writable ? ` <button type="button" class="fd-button fd-button--transparent fr-edit" data-vt="${esc(JSON.stringify({ area: x.area, folder: x.folder }))}">${esc(t('vt.open'))}</button>` : '') +
      '</li>').join('') + '</ul></div>' : '';
  return `<section class="fr-group"><h3 class="fd-title fd-title--h5">${esc(g.name)}</h3>` +
    (rows ? `<div class="fr-wrap"><table class="fd-table fr-table">${head}<tbody class="fd-table__body">${rows}</tbody>${foot}</table></div>`
          : `<p class="start-hint">${esc(t({ versicherungen: 'fr.noIns', kommunikation: 'fr.noKomm', energie: 'fr.noEnergie' }[Fr.tab] || 'fr.noContracts'))}</p>`) + gaps + '</section>';
}

function renderHiddenFolders(list) {
  if (!list.length) return '';
  return `<details class="fr-hidden"><summary>${esc(t('vt.hidden', { n: list.length }))}</summary><ul>` +
    list.map(x => `<li>${esc(frArea(x.area))} · ${esc(x.folder)} <button type="button" class="fd-button fd-button--transparent fr-edit" ` +
      `data-unhide="${esc(JSON.stringify(x))}">${esc(t('vt.unhide'))}</button></li>`).join('') + '</ul></details>';
}

// Fill in a contract: pick the document that describes it, let the AI propose values (nothing is
// stored), check and correct them, then "Übernehmen" stores them at the document in Ordnung!.
const Vt = { area: '', folder: '', docs: [], id: '', spec: null };
// The document that best describes a contract. A letter that names the folder's own provider
// ("Ärzteversorgung" in the folder of that name) beats one from somewhere else – an exemption
// from the Deutsche Rentenversicherung lies there too, but is not this contract. Then the policy,
// a membership confirmation, what changes or bills it; then the newest.
const VT_KIND = [/versicherungsschein|police|vertragsbestätigung|auftragsbestätigung|vertragsübersicht/i, /mitgliedschaft|mitgliedsbescheinigung|nachtrag|vertrag|tarif/i,
  /beitragsrechnung|beitragsbescheinigung|beitragsanpassung|beitrag/i];
const VT_NOT = /befreiung|antrag|rentenversicherung|renteninformation|rentenauskunft|krankmeldung|schaden/i;

function vtBest(docs, folder) {
  const words = folder.split('/').slice(1).flatMap(p => p.split(/[\s&,-]+/)).map(w => w.toLowerCase())
    .filter(w => w.length > 3 && !['versicherung', 'versicherungen', 'gesundheit', 'wohnen', 'kommunikation', 'energie'].includes(w));
  const score = d => {
    const title = d.title.toLowerCase();
    let s = 0;
    if (words.some(w => title.includes(w))) s += 8;
    const kind = VT_KIND.findIndex(re => re.test(d.title));
    if (kind >= 0) s += 6 - 2 * kind;
    if (VT_NOT.test(d.title)) s -= 10;
    return s;
  };
  let best = null;
  for (const d of docs) if (!best || score(d) > score(best)) best = d;   // newest first: ties stay with the newest
  return best;
}

async function openVertrag(target) {
  Object.assign(Vt, { area: target.area, folder: target.folder, id: target.id || '' });
  $('vt-title').textContent = t('vt.title', { where: `${frArea(target.area)} · ${target.folder}` });
  $('vt-msg').textContent = '';
  let found;
  try {
    found = await api(`vertraege/ordner?area=${encodeURIComponent(target.area)}&folder=${encodeURIComponent(target.folder)}`);
  } catch (e) { toast(esc(errText(e))); return; }
  Vt.spec = found.vorlage;
  Vt.docs = found.items;
  const link = (found.link || '').replace(/\/$/, '');
  if (!Vt.id) Vt.id = (vtBest(Vt.docs, target.folder) || {}).id || '';
  $('vt-docs').innerHTML = Vt.docs.map(d => `<label class="vt-doc"><input type="radio" name="vt-doc" value="${esc(d.id)}"${d.id === Vt.id ? ' checked' : ''}>` +
    `<span class="vt-date">${esc(formatDate(d.date))}</span> <span>${esc(d.title)}</span>` +
    (d.vorlage === 'vertrag' ? ` <span class="fr-ki">${esc(t('vt.has'))}</span>` : '') +
    (link ? ` <a class="fd-link" target="_blank" rel="noopener" href="${esc(link)}/#/dok/${encodeURIComponent(d.id)}">${esc(t('vt.view'))}</a>` : '') +
    '</label>').join('') || `<p class="start-hint">${esc(t('vt.noDocs'))}</p>`;
  $('vt-docs').querySelectorAll('input').forEach(r => r.addEventListener('change', () => { Vt.id = r.value; vtLoadCurrent(); }));
  await vtLoadCurrent();
  $('vt-dlg').showModal();
}

async function vtLoadCurrent() {
  let werte = {};
  if (Vt.id) {
    try { const rec = await api(`vertraege/dokument/${Vt.id}`); if (rec.vorlage === 'vertrag') werte = rec.werte || {}; } catch { /* none */ }
  }
  vtForm(werte);
}

const vtLabel = f => { const k = 'vt.f.' + f.name; const s = t(k); return s === k ? (f.label || f.name) : s; };

function vtForm(werte) {
  $('vt-form').innerHTML = Vt.spec.felder.map(f => {
    const v = werte[f.name] || '';
    let input;
    if (f.typ === 'auswahl') {
      input = `<select class="fd-input" data-f="${esc(f.name)}"><option value=""></option>` +
        (f.optionen || []).map(o => `<option value="${esc(o)}"${o === v ? ' selected' : ''}>${esc(t('fr.iv.' + o) === 'fr.iv.' + o ? o : t('fr.iv.' + o))}</option>`).join('') + '</select>';
    } else {
      const type = f.typ === 'datum' ? 'date' : 'text';
      const shown = f.typ === 'betrag' && v ? Number(v).toLocaleString(LANG, { minimumFractionDigits: 2, useGrouping: false }) : v;
      input = `<input class="fd-input" type="${type}" data-f="${esc(f.name)}" value="${esc(shown)}"` +
        (f.typ === 'dauer' ? ` placeholder="${esc(t('vt.ph.dauer'))}"` : '') +
        (f.typ === 'zahl' ? ' inputmode="numeric"' : '') + '>';
    }
    const hint = t('vt.h.' + f.name);
    return `<label class="vt-row"><span>${esc(vtLabel(f))}</span>${input}` +
      (hint !== 'vt.h.' + f.name ? `<small class="fr-sub">${esc(hint)}</small>` : '') + '</label>';
  }).join('');
}

async function vtAI() {
  if (!Vt.id) { setMsg($('vt-msg'), t('vt.pick'), false); return; }
  const btn = $('vt-ai');
  btn.disabled = true;
  setMsg($('vt-msg'), t('vt.reading'), true);
  try {
    const r = await api(`vertraege/dokument/${Vt.id}/vorschlag`, { method: 'POST' });
    if (!r.found || !r.vorschlag || r.vorschlag.vorlage !== 'vertrag') { setMsg($('vt-msg'), t('vt.nothing'), false); return; }
    // what is already typed stays, the proposal fills the rest
    const now = vtValues();
    vtForm({ ...r.vorschlag.werte, ...Object.fromEntries(Object.entries(now).filter(([, v]) => v)) });
    setMsg($('vt-msg'), t('vt.proposed'), true);
  } catch (e) { setMsg($('vt-msg'), errText(e), false); } finally { btn.disabled = false; }
}

function vtValues() {
  return Object.fromEntries([...$('vt-form').querySelectorAll('[data-f]')].map(el => [el.dataset.f, el.value.trim()]));
}

async function vtSave() {
  if (!Vt.id) { setMsg($('vt-msg'), t('vt.pick'), false); return; }
  try {
    await api(`vertraege/dokument/${Vt.id}`, { method: 'PUT', body: JSON.stringify({ werte: vtValues() }) });
    $('vt-dlg').close();
    toast(esc(t('vt.saved')), null, 4000);
    loadFristen();
  } catch (e) { setMsg($('vt-msg'), errText(e), false); }
}

async function vtNone() {
  if (!confirm(t('vt.noneConfirm', { folder: Vt.folder }))) return;
  try {
    await api('vertraege/ordner', { method: 'POST', body: JSON.stringify({ area: Vt.area, folder: Vt.folder }) });
    $('vt-dlg').close();
    loadFristen();
  } catch (e) { setMsg($('vt-msg'), errText(e), false); }
}

function renderHaushalte() {
  const list = $('fr-hh-list');
  list.innerHTML = '';
  const bereiche = Fr.hh.bereiche || [];
  Fr.hh.haushalte.forEach((h, i) => {
    const row = document.createElement('div');
    row.className = 'fr-hh-row';
    const taken = new Set(Fr.hh.haushalte.flatMap((o, j) => j === i ? [] : o.areas));
    row.innerHTML = `<input class="fd-input fr-hh-name" maxlength="60" value="${esc(h.name)}" placeholder="${esc(t('fr.hh.name'))}">` +
      '<span class="fr-hh-areas">' + bereiche.map(b => `<label class="${taken.has(b.name) ? 'is-taken' : ''}"><input type="checkbox" value="${esc(b.name)}"` +
        `${h.areas.includes(b.name) ? ' checked' : ''}${taken.has(b.name) ? ' disabled' : ''}> ${esc(b.label)}</label>`).join('') + '</span>' +
      `<button type="button" class="fd-button fd-button--transparent" aria-label="${esc(t('fr.hh.remove'))}" title="${esc(t('fr.hh.remove'))}">✕</button>`;
    row.querySelector('.fr-hh-name').addEventListener('input', e => { h.name = e.target.value; });
    row.querySelectorAll('input[type=checkbox]').forEach(c => c.addEventListener('change', () => {
      h.areas = [...row.querySelectorAll('input[type=checkbox]:checked')].map(x => x.value);
      renderHaushalte();
    }));
    row.querySelector('button').addEventListener('click', () => { Fr.hh.haushalte.splice(i, 1); renderHaushalte(); });
    list.appendChild(row);
  });
}

async function saveHaushalte() {
  try {
    const body = { haushalte: Fr.hh.haushalte.map(h => ({ name: h.name.trim(), areas: h.areas })).filter(h => h.name) };
    const saved = await api('haushalte', { method: 'PUT', body: JSON.stringify(body) });
    Fr.hh = { ...Fr.hh, ...saved };
    setMsg($('fr-hh-msg'), t('fr.hh.saved'), true);
    renderHaushalte();
    loadFristen();
  } catch (e) { setMsg($('fr-hh-msg'), errText(e), false); }
}

async function loadOrdnung() {
  $('ord-msg').textContent = '';
  let c;
  try { c = await api('ordnung'); } catch (e) { setMsg($('ord-msg'), errText(e), false); return; }
  $('ord-url').value = c.url;
  $('ord-link').value = c.link === c.url ? '' : c.link;
  $('ord-token').value = '';
  $('ord-remind').value = c.erinnern || '';
  $('ord-token-state').textContent = c.token_set ? t('vk.token.set') : t('vk.token.none');
}

async function saveOrdnung() {
  const body = { url: $('ord-url').value.trim(), link: $('ord-link').value.trim(), erinnern: $('ord-remind').value.trim() };
  if ($('ord-token').value.trim()) body.token = $('ord-token').value.trim();
  try {
    const c = await api('ordnung', { method: 'PUT', body: JSON.stringify(body) });
    $('ord-token').value = '';
    $('ord-token-state').textContent = c.token_set ? t('vk.token.set') : t('vk.token.none');
    if (c.ready) {
      const mappen = await api('ordnung/mappen');
      setMsg($('ord-msg'), t('ord.ok', { n: mappen.length }), true);
    }
  } catch (e) { setMsg($('ord-msg'), errText(e), false); }
}

async function loadVikunja() {
  $('vk-msg').textContent = '';
  let c;
  try { c = await api('vikunja'); } catch (e) { setMsg($('vk-msg'), errText(e), false); return; }
  $('vk-url').value = c.url;
  $('vk-token').value = '';
  $('vk-token-state').textContent = c.token_set ? t('vk.token.set') : t('vk.token.none');
  const sel = $('vk-project');
  sel.innerHTML = c.project_id ? `<option value="${c.project_id}">${esc(c.project_title || '#' + c.project_id)}</option>` : `<option value="0">–</option>`;
  if (c.token_set) fillVikunjaProjects(c.project_id);
}

async function fillVikunjaProjects(current) {
  try {
    const projects = await api('vikunja/projects');
    const byId = Object.fromEntries(projects.map(p => [p.id, p]));
    const name = p => (p.parent && byId[p.parent] ? name(byId[p.parent]) + ' › ' : '') + p.title;
    $('vk-project').innerHTML = `<option value="0">${esc(t('vk.project.pick'))}</option>` +
      projects.map(p => `<option value="${p.id}"${p.id === current ? ' selected' : ''}>${esc(name(p))}</option>`).join('');
    return true;
  } catch (e) { setMsg($('vk-msg'), errText(e), false); return false; }
}

async function saveVikunja() {
  const body = { url: $('vk-url').value.trim() };
  if ($('vk-token').value.trim()) body.token = $('vk-token').value.trim();
  const sel = $('vk-project');
  body.project_id = Number(sel.value) || 0;
  body.project_title = sel.selectedOptions[0] ? sel.selectedOptions[0].textContent : '';
  try {
    const c = await api('vikunja', { method: 'PUT', body: JSON.stringify(body) });
    $('vk-token').value = '';
    $('vk-token-state').textContent = c.token_set ? t('vk.token.set') : t('vk.token.none');
    if (c.token_set && await fillVikunjaProjects(c.project_id)) {
      setMsg($('vk-msg'), c.ready ? t('vk.ok') : t('vk.pick'), true);
    }
    loadStatus();
  } catch (e) { setMsg($('vk-msg'), errText(e), false); }
}

// -------------------------------------------------------------- QR sticker
// A sticker on the device: the phone opens its manual (a PDF in the reader, at a page if wanted).

const qrLink = (doc, page) => `${location.origin}${location.pathname}#/dokument/${doc.id}${page ? '/' + page : ''}`;
let qrDoc = null;

function openQr(doc) {
  qrDoc = doc;
  $('qr-text').value = doc.title;
  const pdf = doc.ext === 'pdf';
  document.querySelectorAll('.qr-pagefield').forEach(el => { el.hidden = !pdf; });
  $('qr-page').value = pdf && Reader.doc && Reader.doc.id === doc.id && Reader.page > 1 ? Reader.page : '';
  $('qr-size').value = store.get('qrSize', '40');
  paintQr();
  $('qr-dlg').showModal();
}

function qrCurrent() {
  const page = Math.max(0, Number($('qr-page').value) || 0);
  return { url: qrLink(qrDoc, qrDoc.ext === 'pdf' ? page : 0), label: $('qr-text').value.trim(), mm: Number($('qr-size').value) };
}

function paintQr() {
  const q = qrCurrent();
  $('qr-img').src = 'api/qr?text=' + encodeURIComponent(q.url);
  $('qr-label').textContent = q.label;
  $('qr-url').textContent = q.url;
}

async function printQr() {
  const q = qrCurrent();
  store.set('qrSize', String(q.mm));
  let svg;
  try {
    const res = await fetch('api/qr?text=' + encodeURIComponent(q.url), { credentials: 'same-origin' });
    if (!res.ok) throw new Error(res.statusText);
    svg = await res.text();
  } catch (e) { toast(esc(errText(e))); return; }
  const w = window.open('', '_blank', 'width=480,height=640');
  if (!w) { toast(esc(t('qr.popup'))); return; }
  const font = Math.max(2.4, q.mm * 0.09).toFixed(1);
  w.document.write(`<!doctype html><html lang="${LANG}"><head><meta charset="utf-8"><title>${esc(q.label)}</title><style>
    @page { margin: 4mm; } html, body { margin: 0; font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; }
    .label { width: ${q.mm}mm; display: inline-flex; flex-direction: column; align-items: center; gap: 1mm; padding: 2mm;
      border: 0.2mm dashed #bbb; box-sizing: content-box; }
    .label svg { width: ${q.mm}mm; height: ${q.mm}mm; display: block; }
    .label span { font-size: ${font}mm; line-height: 1.15; text-align: center; overflow-wrap: anywhere; font-weight: 600; }
    @media print { .label { border-color: transparent; } }
  </style></head><body><div class="label">${svg}<span>${esc(q.label)}</span></div></body></html>`);
  w.document.close();
  w.focus();
  setTimeout(() => { w.print(); }, 250);
}

function initQr() {
  ['qr-text', 'qr-page', 'qr-size'].forEach(id => $(id).addEventListener('input', debounce(paintQr, 250)));
  $('qr-size').addEventListener('change', paintQr);
  $('qr-print').addEventListener('click', printQr);
  $('qr-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(qrCurrent().url); toast(esc(t('qr.copied')), null, 2500); }
    catch { toast(esc(qrCurrent().url)); }
  });
}

// ------------------------------------------------------- table of contents
// A magazine's articles with the PDF page they start on: a side panel in the reader. Made by the
// AI on request – for one issue in the reader, or for every issue of a shelf at once.


async function loadToc(doc) {
  Reader.toc = [];
  paintToc();
  try { Reader.toc = (await api(`documents/${doc.id}/toc`)).entries; } catch { /* stays empty */ }
  if (Reader.doc === doc) paintToc();
}

function paintToc() {
  const n = Reader.toc.length;
  $('pdf-toc-btn').textContent = n ? `${t('toc.btn')} (${n})` : t('toc.btn');
  const list = $('pdf-toc-list');
  list.innerHTML = Reader.toc.map((e, i) =>
    `<li><button type="button" class="pdf-toc__item" data-i="${i}"><span class="pdf-toc__page">${e.page}</span>` +
    `<span class="pdf-toc__text"><span class="pdf-toc__title">${esc(e.title)}</span>` +
    (e.summary ? `<span class="pdf-toc__sum">${esc(e.summary)}</span>` : '') + `</span></button></li>`).join('');
  list.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
    scrollToPage(Reader.toc[Number(b.dataset.i)].page);
    if (matchMedia('(max-width: 700px)').matches) showToc(false);
  }));
  const may = Reader.doc && canWrite(Reader.doc) && State.status && State.status.ask;
  $('pdf-toc-empty').hidden = n > 0;
  $('pdf-toc-make').hidden = !may;
  $('pdf-toc-foot').hidden = !n || !may;
  $('pdf-toc-foot').innerHTML = n && may ? `<button type="button" class="fd-link pdf-toc__redo">${esc(t('toc.redo'))}</button>` : '';
  $('pdf-toc-foot').querySelector('button')?.addEventListener('click', () => makeToc(Reader.doc));
  markTocEntry();
}

function markTocEntry() {
  let at = -1;
  Reader.toc.forEach((e, i) => { if (e.page <= Reader.page) at = i; });
  $('pdf-toc-list').querySelectorAll('.pdf-toc__item').forEach((b, i) => b.classList.toggle('is-current', i === at));
}

function showToc(on) {
  $('pdf-toc').hidden = !on;
  $('pdf-toc-btn').setAttribute('aria-pressed', String(on));
  store.set('readerToc', on);
  if (Reader.pdf) setZoom(Reader.zoom);            // the pages get narrower or wider
}

async function makeToc(doc, quiet = false) {
  if (!quiet) { $('pdf-toc-make').disabled = true; toast(esc(t('toc.busy', { title: doc.title })), null, 120000); }
  try {
    const r = await api(`documents/${doc.id}/toc`, { method: 'POST' });
    if (!quiet) $('toast').hidden = true;
    if (Reader.doc && Reader.doc.id === doc.id) { Reader.toc = r.entries; paintToc(); showToc(true); }
    return r.entries.length;
  } catch (e) {
    if (!quiet) toast(esc(errText(e)), null, 15000);
    throw e;
  } finally { $('pdf-toc-make').disabled = false; }
}

async function makeTocsForShelf() {
  let known;
  try { known = new Set(await api('tocs')); } catch (e) { toast(esc(errText(e))); return; }
  const todo = State.items.filter(d => d.ext === 'pdf' && canWrite(d) && !known.has(d.sha256));
  if (!todo.length) { toast(esc(t('toc.all.none')), null, 4000); return; }
  if (!confirm(t('toc.all.q', { n: todo.length, cost: (todo.length * 0.06).toLocaleString(LANG, { style: 'currency', currency: 'USD' }) }))) return;
  $('shelf-toc').disabled = true;
  let done = 0;
  try {
    for (const doc of todo) {
      toast(esc(t('toc.all.busy', { n: done + 1, total: todo.length, title: doc.title })), null, 180000);
      await makeToc(doc, true);
      done++;
    }
    toast(esc(t('toc.all.done', { n: done })), null, 6000);
  } catch (e) {
    toast(esc(`${t('toc.all.stopped', { n: done })} ${errText(e)}`), null, 15000);
  } finally { $('shelf-toc').disabled = false; }
}

function initToc() {
  $('pdf-toc-btn').addEventListener('click', () => showToc($('pdf-toc').hidden));
  $('pdf-toc-close').addEventListener('click', () => showToc(false));
  $('pdf-toc-make').addEventListener('click', () => makeToc(Reader.doc).catch(() => null));
  $('shelf-toc').addEventListener('click', makeTocsForShelf);
  if (store.get('readerToc', false) && !matchMedia('(max-width: 700px)').matches) { $('pdf-toc').hidden = false; $('pdf-toc-btn').setAttribute('aria-pressed', 'true'); }
}

// ----------------------------------------------------------------- reader
// PDFs open in Wissen!'s own reader (pdf.js): pages are drawn when they come near, the page one
// is on is remembered per account (and per content), so a magazine opens where it was left.
// "#/pdf/<id>/<page>" opens at a page – used by QR stickers, the AI's sources and links in pages.

let pdfjsLib = null;
const Reader = { doc: null, pdf: null, task: null, zoom: 1, page: 1, total: 0, sheets: [], ratio: 1.414,
  observer: null, drawn: new Map(), saveTimer: null, token: 0, done: false, toc: [] };

async function loadPdfjs() {
  if (!pdfjsLib) {
    pdfjsLib = await import('./vendor/pdfjs/pdf.min.mjs');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.mjs';
  }
  return pdfjsLib;
}

async function loadReading() {
  try { State.reading = await api('me/reading'); } catch { State.reading = {}; }
}

async function openLink(id, page) {
  // a QR sticker or shared link: a page opens as page, a PDF in the reader (at the page, if given)
  try {
    const doc = await api('documents/' + id);
    location.replace(doc.ext === 'md' ? `#/seite/${doc.id}` : `#/pdf/${doc.id}${page ? '/' + page : ''}`);
  } catch (e) { toast(esc(errText(e))); location.replace('#/start'); }
}

function closeReader() {
  if (!Reader.doc) return;
  saveReading(true);
  Reader.observer?.disconnect();
  Reader.task?.destroy?.();
  Reader.drawn.forEach(r => r.task?.cancel?.());
  Object.assign(Reader, { doc: null, pdf: null, task: null, sheets: [], drawn: new Map(), observer: null });
  $('pdf-body').innerHTML = '';
  document.title = 'Wissen!';
  if (!$('archive-layout').hidden) renderList();          // progress on the shelf
}

async function openReader(id, page) {
  if (Reader.doc && Reader.doc.id === id) { if (page) scrollToPage(page); return; }
  closeReader();
  const token = ++Reader.token;
  const body = $('pdf-body');
  body.innerHTML = `<p class="preview__none">${esc(t('rd.loading'))}</p>`;
  try {
    const doc = await api('documents/' + id);
    if (doc.ext === 'md') { location.replace('#/seite/' + doc.id); return; }
    const lib = await loadPdfjs();
    const task = lib.getDocument({ url: `api/documents/${doc.id}/file`, withCredentials: true,
      standardFontDataUrl: 'vendor/pdfjs/standard_fonts/', isEvalSupported: false });
    const pdf = await task.promise;
    if (token !== Reader.token) { task.destroy(); return; }
    const first = await pdf.getPage(1);
    const vp = first.getViewport({ scale: 1 });
    const saved = State.reading[doc.id] || {};
    Object.assign(Reader, { doc, pdf, task, page: 0, total: pdf.numPages, ratio: vp.height / vp.width,
      zoom: Number(store.get('readerZoom', 1)) || 1, done: !!saved.done, drawn: new Map() });
    document.title = doc.title + ' – Wissen!';
    $('pdf-title').textContent = doc.title;
    $('pdf-title').title = [areaLabel(doc.area), ...(doc.folder ? doc.folder.split('/') : []), doc.title].join(' › ');
    $('pdf-total').textContent = t('rd.of', { n: pdf.numPages });
    $('pdf-page').max = pdf.numPages;
    $('pdf-download').href = `api/documents/${doc.id}/file?download=true`;
    paintPin($('pdf-pin'), doc);
    $('pdf-pin').onclick = () => togglePin(doc);
    $('pdf-menu').onclick = () => docMenu($('pdf-menu'), doc);
    $('pdf-ai').hidden = !aiFor(doc);
    $('pdf-ai').onclick = () => openAiTask(doc);
    paintDone();
    loadToc(doc);
    buildSheets();
    const start = page || (saved.done ? 1 : saved.page) || 1;
    scrollToPage(Math.min(Math.max(1, start), pdf.numPages), false);
    if (!saved.total || saved.total !== pdf.numPages) saveReading(true);
  } catch (e) {
    if (token === Reader.token) body.innerHTML = `<p class="preview__none">${esc(errText(e))}</p>`;
  }
}

function sheetWidth() {
  const avail = $('pdf-body').clientWidth - 32;
  return Math.max(200, Math.round(Math.min(avail, 1000) * Reader.zoom));
}

function buildSheets() {
  const body = $('pdf-body');
  body.innerHTML = '';
  Reader.observer?.disconnect();
  Reader.drawn.forEach(r => r.task?.cancel?.());
  Reader.drawn = new Map();
  const w = sheetWidth();
  Reader.sheets = [];
  for (let n = 1; n <= Reader.total; n++) {
    const sheet = document.createElement('div');
    sheet.className = 'pdf-sheet';
    sheet.dataset.n = n;
    sheet.style.width = w + 'px';
    sheet.style.height = Math.round(w * Reader.ratio) + 'px';
    body.appendChild(sheet);
    Reader.sheets.push(sheet);
  }
  Reader.observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      const n = Number(e.target.dataset.n);
      if (e.isIntersecting) drawPage(n);
      else forgetPage(n);
    }
  }, { root: body, rootMargin: '150% 0px' });
  Reader.sheets.forEach(sh => Reader.observer.observe(sh));
}

async function drawPage(n) {
  if (Reader.drawn.has(n) || !Reader.pdf) return;
  const entry = { task: null };
  Reader.drawn.set(n, entry);
  const pdf = Reader.pdf;
  try {
    const page = await pdf.getPage(n);
    if (Reader.pdf !== pdf || Reader.drawn.get(n) !== entry) return;
    const sheet = Reader.sheets[n - 1];
    const w = sheetWidth();
    const base = page.getViewport({ scale: 1 });
    const css = w / base.width;
    sheet.style.height = Math.round(base.height * css) + 'px';     // pages may differ from page 1
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const vp = page.getViewport({ scale: css * dpr });
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(vp.width);
    canvas.height = Math.floor(vp.height);
    entry.task = page.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
    await entry.task.promise;
    if (Reader.drawn.get(n) !== entry) return;
    sheet.replaceChildren(canvas);
  } catch (e) {
    if (e?.name !== 'RenderingCancelledException') Reader.drawn.delete(n);
  }
}

function forgetPage(n) {
  const entry = Reader.drawn.get(n);
  if (!entry) return;
  entry.task?.cancel?.();
  Reader.drawn.delete(n);
  Reader.sheets[n - 1]?.replaceChildren();          // memory: a 130-page magazine stays light
}

function scrollToPage(n, smooth = true) {
  const sheet = Reader.sheets[n - 1];
  if (!sheet) return;
  $('pdf-body').scrollTo({ top: sheet.offsetTop - 12, behavior: smooth ? 'smooth' : 'auto' });
  setPage(n);
}

function setPage(n) {
  if (n === Reader.page && $('pdf-page').value == n) return;
  Reader.page = n;
  if (document.activeElement !== $('pdf-page')) $('pdf-page').value = n;
  if (Reader.doc) history.replaceState(null, '', `#/pdf/${Reader.doc.id}/${n}`);
  if (n === Reader.total && Reader.total > 1 && !Reader.done) { Reader.done = true; paintDone(); }
  markTocEntry();
  saveReading();
}

function pageInView() {
  const body = $('pdf-body');
  const mid = body.scrollTop + body.clientHeight / 3;
  let lo = 0, hi = Reader.sheets.length - 1;
  while (lo < hi) {                                   // sheets are in order: binary search
    const m = (lo + hi + 1) >> 1;
    if (Reader.sheets[m].offsetTop <= mid) lo = m; else hi = m - 1;
  }
  return lo + 1;
}

function saveReading(now = false) {
  clearTimeout(Reader.saveTimer);
  const doc = Reader.doc;
  if (!doc) return;
  const body = { id: doc.id, page: Reader.page, total: Reader.total, done: Reader.done };
  const send = () => api('me/reading', { method: 'PUT', body: JSON.stringify(body) })
    .then(r => { State.reading[doc.id] = r; }).catch(() => null);
  State.reading[doc.id] = { ...(State.reading[doc.id] || {}), page: body.page, total: body.total, done: body.done };
  if (now) send(); else Reader.saveTimer = setTimeout(send, 1500);
}

function paintDone() {
  const b = $('pdf-done');
  b.setAttribute('aria-pressed', String(Reader.done));
  b.textContent = (Reader.done ? '✓ ' : '') + t('rd.done');
}

function setZoom(z) {
  const keep = Reader.page;
  Reader.zoom = Math.max(0.5, Math.min(3, Math.round(z * 100) / 100));
  store.set('readerZoom', Reader.zoom);
  buildSheets();
  scrollToPage(keep, false);
}

function initReader() {
  let ticking = false;
  $('pdf-body').addEventListener('scroll', () => {
    if (ticking || !Reader.pdf) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; setPage(pageInView()); });
  }, { passive: true });
  $('pdf-page').addEventListener('change', ev => {
    const n = Math.max(1, Math.min(Reader.total, Number(ev.target.value) || 1));
    scrollToPage(n);
    ev.target.blur();
  });
  $('pdf-zoom-in').addEventListener('click', () => setZoom(Reader.zoom * 1.2));
  $('pdf-zoom-out').addEventListener('click', () => setZoom(Reader.zoom / 1.2));
  $('pdf-zoom-fit').addEventListener('click', () => setZoom(1));
  $('pdf-done').addEventListener('click', () => { Reader.done = !Reader.done; paintDone(); saveReading(true); });
  $('pdf-body').addEventListener('keydown', ev => {
    if (ev.key === 'PageDown' || ev.key === 'ArrowRight') { scrollToPage(Math.min(Reader.total, Reader.page + 1)); ev.preventDefault(); }
    if (ev.key === 'PageUp' || ev.key === 'ArrowLeft') { scrollToPage(Math.max(1, Reader.page - 1)); ev.preventDefault(); }
  });
  let resizeTimer = null;
  addEventListener('resize', () => {
    if (!Reader.pdf) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => setZoom(Reader.zoom), 250);
  });
  addEventListener('pagehide', () => saveReading(true));
}

// ------------------------------------------------------------------ pages
// A page is a Markdown file. It is rendered in the browser (marked), cleaned (DOMPurify),
// and its relative links are bent: pictures come from the page's folder via the API,
// links to other pages open them here, links to a PDF (with #page=N) open the PDF.

const CALLOUTS = { NOTE: 'note', TIP: 'tip', IMPORTANT: 'important', WARNING: 'warning', CAUTION: 'caution', INFO: 'note' };

function splitHead(text) {
  const m = /^﻿?---[ \t]*\r?\n[\s\S]*?\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  return m ? text.slice(m[0].length) : text;
}

// a link in Markdown is usually already %-encoded ("Bild%20eins.png"); decode each part once,
// then encode it again, so neither "Bild eins.png" nor "Bild%20eins.png" ends up as %2520
const safeDecode = part => { try { return decodeURIComponent(part); } catch { return part; } };
const assetUrl = (doc, rel) => `api/documents/${doc.id}/asset/${rel.split('/').map(p => encodeURIComponent(safeDecode(p))).join('/')}`;

const isExternal = href => /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href);

function resolvePath(base, rel) {
  const parts = base.split('/').slice(0, -1);
  for (const p of rel.split('/')) {
    if (p === '..') parts.pop(); else if (p && p !== '.') parts.push(p);
  }
  return parts.join('/');
}

async function renderPage(box, doc, text) {
  const html = marked.parse(splitHead(text), { gfm: true, breaks: false });
  box.innerHTML = DOMPurify.sanitize(html, { ADD_ATTR: ['target'] });
  // the title lives in the head block; a page without its own first heading shows it on top
  if (!box.firstElementChild || box.firstElementChild.tagName !== 'H1') {
    const h1 = document.createElement('h1');
    h1.textContent = doc.title;
    box.prepend(h1);
  }
  // pictures and attachments from the page's own folder
  box.querySelectorAll('img[src]').forEach(img => {
    const src = img.getAttribute('src');
    if (!isExternal(src)) img.src = assetUrl(doc, src);
    img.loading = 'lazy';
  });
  box.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (isExternal(href)) {
      if (!href.startsWith('#')) { a.target = '_blank'; a.rel = 'noopener'; }
      return;
    }
    const [file, frag] = href.split('#');
    const target = resolvePath(doc.path, safeDecode(file));
    a.href = '#';
    a.addEventListener('click', async ev => {
      ev.preventDefault();
      try {
        const hit = await api('documents/by-path?path=' + encodeURIComponent(target));
        if (hit.ext === 'md') location.hash = '#/seite/' + hit.id + (frag ? '/' + encodeURIComponent(safeDecode(frag)) : '');
        else if (hit.ext === 'pdf') {          // "Anleitung.pdf#page=12" opens the reader at that page
          const page = (frag || '').match(/page=(\d+)/);
          location.hash = `#/pdf/${hit.id}${page ? '/' + page[1] : ''}`;
        } else window.open(`api/documents/${hit.id}/file${frag ? '#' + frag : ''}`, '_blank', 'noopener');
      } catch {
        window.open(assetUrl(doc, href.split('#')[0]), '_blank', 'noopener');
      }
    });
  });
  // > [!NOTE] … as a coloured box
  box.querySelectorAll('blockquote').forEach(q => {
    const first = q.querySelector('p');
    const m = first && /^\s*\[!(\w+)\]\s*/.exec(first.innerHTML);
    if (!m || !CALLOUTS[m[1].toUpperCase()]) return;
    first.innerHTML = first.innerHTML.slice(m[0].length);
    q.classList.add('callout', 'callout--' + CALLOUTS[m[1].toUpperCase()]);
  });
  box.querySelectorAll('input[type=checkbox]').forEach(c => { c.disabled = true; });
  addAnchors(box, doc);
  // code blocks: ```mermaid as a diagram, ```geojson as a map (as GitHub shows them), the rest in colour
  const code = [...box.querySelectorAll('pre > code')];
  const charts = code.filter(c => c.classList.contains('language-mermaid'));
  const maps = code.filter(c => c.classList.contains('language-geojson'));
  const tables = code.filter(c => c.classList.contains('language-ordnung'));
  const plain = code.filter(c => /\blanguage-/.test(c.className) && !charts.includes(c) && !maps.includes(c) && !tables.includes(c));
  if (tables.length) drawOrdnung(tables);
  if (charts.length) drawCharts(charts);
  if (maps.length) drawMaps(maps);
  if (plain.length) colourCode(plain);
}

// ------------------------------------------------------------------ Markdown extras
// footnotes ([^1] and "[^1]: text"), ==marked text==; both as GitHub/Obsidian write them.
// The editor keeps them as plain text, so a page written elsewhere comes back unchanged.

const Foot = { defs: new Map(), order: [] };

marked.use({
  hooks: {
    preprocess(md) { Foot.defs = new Map(); Foot.order = []; return md; },
    postprocess(html) { return html + footnoteList(); },
  },
  extensions: [
    {
      name: 'footnoteDef', level: 'block',
      start(src) { const m = /^\[\^[^\]\s]+\]:/m.exec(src); return m ? m.index : undefined; },
      tokenizer(src) {
        const m = /^\[\^([^\]\s]+)\]:[ \t]*([^\n]*(?:\n(?: {2,}|\t)[^\n]*)*)(?:\n+|$)/.exec(src);
        if (!m) return undefined;
        if (!Foot.defs.has(m[1])) Foot.defs.set(m[1], this.lexer.inlineTokens(m[2].replace(/\n[ \t]+/g, ' ').trim()));
        return { type: 'footnoteDef', raw: m[0] };
      },
      renderer() { return ''; },
    },
    {
      name: 'footnoteRef', level: 'inline',
      start(src) { const i = src.indexOf('[^'); return i < 0 ? undefined : i; },
      tokenizer(src) {
        const m = /^\[\^([^\]\s]+)\](?!:)/.exec(src);
        return m ? { type: 'footnoteRef', raw: m[0], id: m[1] } : undefined;
      },
      renderer(tok) {
        if (!Foot.defs.has(tok.id)) return esc(tok.raw);
        let n = Foot.order.indexOf(tok.id);
        if (n < 0) n = Foot.order.push(tok.id) - 1;
        return `<sup class="fn-ref" data-anchor="fnref-${esc(tok.id)}"><a href="#fn-${esc(tok.id)}">${n + 1}</a></sup>`;
      },
    },
    {
      name: 'mark', level: 'inline',
      start(src) { const i = src.indexOf('=='); return i < 0 ? undefined : i; },
      tokenizer(src) {
        const m = /^==(?=[^\s=])([\s\S]*?[^\s=])==(?!=)/.exec(src);
        return m ? { type: 'mark', raw: m[0], tokens: this.lexer.inlineTokens(m[1]) } : undefined;
      },
      renderer(tok) { return `<mark>${this.parser.parseInline(tok.tokens)}</mark>`; },
    },
  ],
});

function footnoteList() {
  const ids = [...Foot.order, ...[...Foot.defs.keys()].filter(id => !Foot.order.includes(id))];
  if (!ids.length) return '';
  const items = ids.map(id => {
    const back = Foot.order.includes(id)
      ? ` <a href="#fnref-${esc(id)}" class="fn-back" title="${esc(t('page.fnBack'))}" aria-label="${esc(t('page.fnBack'))}">↩</a>` : '';
    return `<li data-anchor="fn-${esc(id)}">${marked.Parser.parseInline(Foot.defs.get(id))}${back}</li>`;
  });
  return `<section class="footnotes"><ol>${items.join('')}</ol></section>`;
}

// Headings get an anchor like GitHub's ("## Nächste Schritte" → #nächste-schritte): a link
// "#nächste-schritte" jumps there, "Seite.md#nächste-schritte" opens the page at it, and the
// "#" next to a heading copies the address. Pages with three or more sections get contents.
const slugify = text => text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');

function addAnchors(box, doc) {
  const seen = new Map();
  const heads = [...box.querySelectorAll('h1, h2, h3, h4, h5, h6')];
  for (const h of heads) {
    const base = slugify(h.textContent) || 'abschnitt';
    const n = seen.get(base) ?? -1;
    seen.set(base, n + 1);
    h.dataset.anchor = n < 0 ? base : `${base}-${n + 1}`;
    h.dataset.label = h.textContent;
    const a = document.createElement('a');
    a.className = 'h-anchor';
    a.href = '#' + h.dataset.anchor;
    a.textContent = '#';
    a.title = t('page.anchor');
    a.setAttribute('aria-label', t('page.anchor'));
    h.appendChild(a);
  }
  const sections = heads.filter(h => h.tagName === 'H2' || h.tagName === 'H3');
  if (sections.length >= 3) {
    const toc = document.createElement('details');
    toc.className = 'toc';
    toc.open = store.get('toc', true);
    toc.addEventListener('toggle', () => store.set('toc', toc.open));
    toc.innerHTML = `<summary>${esc(t('page.toc'))}</summary><ol>` + sections.map(h =>
      `<li class="toc--${h.tagName.toLowerCase()}"><a href="#${esc(h.dataset.anchor)}">${esc(h.dataset.label)}</a></li>`).join('') + '</ol>';
    const first = box.firstElementChild;
    if (first && first.tagName === 'H1') first.after(toc); else box.prepend(toc);
  }
  box._doc = doc;
  if (!box._anchors) {
    box._anchors = true;
    box.addEventListener('click', onAnchorClick);
  }
}

function onAnchorClick(ev) {
  const a = ev.target.closest('a[href^="#"]');
  const box = ev.currentTarget;
  if (!a || !box.contains(a)) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#/')) return;
  ev.preventDefault();
  const name = safeDecode(href.slice(1));
  const doc = box._doc;
  const here = doc && $('page-body') === box;
  if (here) history.replaceState(null, '', `#/seite/${doc.id}/${encodeURIComponent(name)}`);
  if (a.classList.contains('h-anchor') && doc) {
    const url = `${location.origin}${location.pathname}#/seite/${doc.id}/${encodeURIComponent(name)}`;
    navigator.clipboard?.writeText(url).then(() => toast(esc(t('page.anchorCopied')), null, 2500), () => {});
  }
  jumpTo(box, name);
}

function jumpTo(box, name) {
  const target = box.querySelector(`[data-anchor="${CSS.escape(name)}"]`)
    || box.querySelector(`[data-anchor="${CSS.escape(slugify(name))}"]`);
  if (!target) return;
  target.scrollIntoView({ block: 'start' });
  target.classList.remove('flash');
  void target.offsetWidth;
  target.classList.add('flash');
}

// big libraries only when a page needs them
const loaded = new Map();
function loadScript(src) {
  if (!loaded.has(src)) {
    loaded.set(src, new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => { loaded.delete(src); reject(new Error(src)); };
      document.head.appendChild(s);
    }));
  }
  return loaded.get(src);
}
function loadStyle(href) {
  if (document.querySelector(`link[href="${href}"]`)) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = href;
  document.head.appendChild(l);
}

async function colourCode(codes) {
  try { await loadScript('vendor/highlight/highlight.min.js'); } catch { return; }
  hljs.configure({ ignoreUnescapedHTML: true });
  for (const c of codes) {
    const lang = (/\blanguage-(\S+)/.exec(c.className) || [])[1];
    if (lang && hljs.getLanguage(lang)) hljs.highlightElement(c);
  }
}

// ```geojson … ``` as a map (Leaflet, OpenStreetMap tiles as in Augenblick!); names and
// descriptions of the features show as text when a point or area is tapped
async function drawMaps(codes) {
  const boxes = codes.map(code => {
    const fig = document.createElement('div');
    fig.className = 'geomap';
    fig.dataset.src = code.textContent;
    code.parentElement.replaceWith(fig);
    return fig;
  });
  loadStyle('vendor/leaflet/leaflet.css');
  try { await loadScript('vendor/leaflet/leaflet.js'); } catch { boxes.forEach(f => blockFailed(f, 'page.mapError')); return; }
  for (const fig of boxes) {
    let data;
    try { data = JSON.parse(fig.dataset.src); } catch { blockFailed(fig, 'page.mapError'); continue; }
    try {
      const map = L.map(fig, { scrollWheelZoom: false, worldCopyJump: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const layer = L.geoJSON(data, {
        onEachFeature(f, l) {
          const p = f.properties || {};
          const text = [p.name || p.title, p.description].filter(Boolean).map(esc);
          if (text.length) l.bindPopup(text.join('<br>'));
        },
      }).addTo(map);
      const bounds = layer.getBounds();
      if (bounds.isValid()) map.fitBounds(bounds, { padding: [24, 24], maxZoom: 16 });
      else map.setView([51.2, 10.4], 5);
    } catch {
      fig.className = 'geomap';
      blockFailed(fig, 'page.mapError');
    }
  }
}

// ```ordnung shows the Aufstellung of a Mappe from Ordnung!, live, with the reader's own rights there:
//   mappe: Führerschein Lena
//   filter: +Bezahlt            (optional: only documents with / -without this tag)
//   spalten: leistung, betrag   (optional: these fields only, in this order)
// A single line without "mappe:" is the Mappe's name. Wissen! asks Ordnung! on the server; the key
// never reaches the browser.
function parseOrdnungBlock(src) {
  const spec = { mappe: '', filter: '', spalten: [] };
  const lines = src.split('\n').map(l => l.trim()).filter(Boolean);
  for (const line of lines) {
    const m = /^(mappe|filter|spalten)\s*:\s*(.*)$/i.exec(line);
    if (!m) { if (!spec.mappe && lines.length === 1) spec.mappe = line; continue; }
    const key = m[1].toLowerCase();
    if (key === 'spalten') spec.spalten = m[2].split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
    else spec[key] = m[2].trim();
  }
  return spec;
}

const ordDate = d => new Date(d + 'T12:00').toLocaleDateString(LANG, { day: '2-digit', month: '2-digit', year: 'numeric' });
const ordMoney = cents => (cents / 100).toLocaleString(LANG, { style: 'currency', currency: 'EUR' });
const ordCents = v => { const n = Number(v); return Number.isFinite(n) ? Math.round(n * 100) : null; };

function ordCell(value, typ) {
  if (value == null || value === '') return '';
  if (typ === 'betrag') { const c = ordCents(value); return c == null ? esc(value) : esc(ordMoney(c)); }
  if (typ === 'datum' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return esc(ordDate(value));
  return esc(value);
}

async function drawOrdnung(codes) {
  for (const code of codes) {
    const fig = document.createElement('figure');
    fig.className = 'ord-block';
    fig.dataset.src = code.textContent;
    code.parentElement.replaceWith(fig);
    const spec = parseOrdnungBlock(fig.dataset.src);
    if (!spec.mappe) { blockFailed(fig, 'ord.noMappe'); continue; }
    fig.innerHTML = `<p class="chart__note">${esc(t('ord.loading', { name: spec.mappe }))}</p>`;
    let table;
    try { table = await api('ordnung/aufstellung?name=' + encodeURIComponent(spec.mappe)); } catch (e) {
      fig.classList.add('chart--failed');
      fig.innerHTML = `<p class="chart__note">${esc(t('ord.failed', { name: spec.mappe }))} ${esc(errText(e))}</p>`;
      continue;
    }
    renderOrdnung(fig, spec, table);
  }
}

function renderOrdnung(fig, spec, table) {
  let rows = table.zeilen || [];
  const tag = spec.filter.replace(/^[+-]/, '');
  if (tag) {
    const want = !spec.filter.startsWith('-');
    rows = rows.filter(r => (r.tags || []).includes(tag) === want);
  }
  let cols = table.spalten || [];
  if (spec.spalten.length) {
    cols = spec.spalten.map(n => cols.find(c => c.name === n || c.label.toLowerCase() === n)).filter(Boolean);
  }
  const link = (table.link || '').replace(/\/$/, '');
  const sums = cols.map(c => {
    if (c.typ !== 'betrag') return null;
    let cents = 0, n = 0;
    rows.forEach(r => { const v = ordCents((r.werte || {})[c.name]); if (v != null) { cents += v; n++; } });
    return { cents, n };
  });
  const head = `<tr><th>${esc(t('ord.date'))}</th><th>${esc(t('ord.doc'))}</th>` +
    cols.map(c => `<th class="${c.typ === 'betrag' ? 'ord-num' : ''}">${esc(c.label)}</th>`).join('') + '</tr>';
  const body = rows.map((r, ri) => {
    const title = link ? `<a href="${esc(link)}/#/dok/${encodeURIComponent(r.id)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : esc(r.title);
    return `<tr><td class="ord-date">${r.date ? esc(ordDate(r.date)) : ''}</td><td>${title}</td>` +
      cols.map((c, ci) => `<td class="${c.typ === 'betrag' ? 'ord-num' : ''}" data-r="${ri}" data-c="${ci}">${ordCell((r.werte || {})[c.name], c.typ)}</td>`).join('') + '</tr>';
  }).join('');
  const withSum = sums.some(Boolean);
  const counted = Math.max(0, ...sums.filter(Boolean).map(x => x.n));
  const sumLabel = counted < rows.length ? t('ord.sumOf', { n: counted, m: rows.length }) : t('ord.sum');
  const foot = withSum ? `<tr><td></td><td>${esc(sumLabel)}</td>` +
    sums.map(x => `<td class="ord-num">${x ? esc(ordMoney(x.cents)) : ''}</td>`).join('') + '</tr>' : '';
  const when = new Date().toLocaleTimeString(LANG, { hour: '2-digit', minute: '2-digit' });
  const src = link ? `<a href="${esc(link)}/" target="_blank" rel="noopener">Ordnung!</a>` : 'Ordnung!';
  fig.innerHTML = rows.length
    ? `<div class="ord-wrap"><table class="ord-table"><thead>${head}</thead><tbody>${body}</tbody>` +
      (foot ? `<tfoot>${foot}</tfoot>` : '') + '</table></div>'
    : `<p class="chart__note">${esc(t('ord.empty'))}</p>`;
  const cap = document.createElement('figcaption');
  cap.className = 'ord-cap';
  cap.innerHTML = t(rows.length === 1 ? 'ord.caption1' : 'ord.caption', { name: esc(table.mappe || spec.mappe), n: rows.length, src, when: esc(when) }) +
    (tag ? ' · ' + esc(t(spec.filter.startsWith('-') ? 'ord.without' : 'ord.with', { tag })) : '') +
    (table.writable && rows.length ? ' · ' + esc(t('ord.editHint')) : '');
  fig.append(cap);
  Object.assign(fig, { _spec: spec, _table: table });
  if (table.writable) ordEditable(fig, rows, cols);
}

// A cell of the table can be changed where the person may write in Ordnung!: click (or Enter),
// type, Enter saves, Esc leaves it. Ordnung! stays where the value lives; the table is fetched anew.
function ordEditable(fig, rows, cols) {
  fig.classList.add('ord-block--edit');
  fig.querySelectorAll('td[data-c]').forEach(td => {
    td.tabIndex = 0;
    td.title = t('ord.editTip');
    const start = () => { if (!td.querySelector('input')) ordEditCell(fig, td, rows[td.dataset.r], cols[td.dataset.c]); };
    td.addEventListener('click', start);
    td.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target === td) { ev.preventDefault(); start(); } });
  });
}

function ordInputValue(value, typ) {
  if (!value) return '';
  if (typ === 'betrag') {
    const c = ordCents(value);
    return c == null ? value : (c / 100).toLocaleString(LANG, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false });
  }
  if (typ === 'datum' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return ordDate(value);
  return value;
}

function ordEditCell(fig, td, row, col) {
  const before = ordInputValue((row.werte || {})[col.name] || '', col.typ);
  const input = document.createElement('input');
  input.className = 'fd-input ord-input';
  input.value = before;
  input.setAttribute('aria-label', `${col.label} – ${row.title}`);
  if (col.typ === 'betrag' || col.typ === 'zahl') input.inputMode = 'decimal';
  td.textContent = '';
  td.appendChild(input);
  input.focus();
  input.select();
  let done = false;
  const finish = async save => {
    if (done) return;
    done = true;
    if (!save || input.value.trim() === before) { renderOrdnung(fig, fig._spec, fig._table); return; }
    input.disabled = true;
    try {
      const r = await api('ordnung/feld', { method: 'PUT', body: JSON.stringify({ dok: row.id, feld: col.name,
        wert: input.value.trim(), typ: col.typ, titel: row.title, label: col.label }) });
      const f = (r.felder || [])[0] || {};
      toast(esc(t('ord.saved', { field: col.label, doc: row.title, value: ordPlain(f.neu, col.typ) || t('ord.emptyValue') })),
        { label: t('ord.undo'), run: undoOrdnung }, 12000);
    } catch (e) {
      toast(esc(errText(e)), null, 12000);
    }
    reloadOrdnung(fig);
  };
  input.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') { ev.preventDefault(); finish(true); }
    else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); finish(false); }
  });
  input.addEventListener('blur', () => finish(true));
}

// a value as plain text, for messages and the AI's proposal
function ordPlain(value, typ) {
  if (value == null || value === '') return '';
  if (typ === 'betrag') { const c = ordCents(value); return c == null ? String(value) : ordMoney(c); }
  if (typ === 'datum' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return ordDate(value);
  return String(value);
}

async function reloadOrdnung(fig) {
  const spec = fig._spec || parseOrdnungBlock(fig.dataset.src);
  if (!spec.mappe) return;
  try { renderOrdnung(fig, spec, await api('ordnung/aufstellung?name=' + encodeURIComponent(spec.mappe))); }
  catch (e) { toast(esc(errText(e))); }
}

// "Rückgängig": the values before the person's last change made here (a cell or the AI) go back
// to Ordnung! – except where somebody changed the field since.
async function undoOrdnung() {
  let r;
  try { r = await api('ordnung/rueckgaengig', { method: 'POST' }); } catch (e) { toast(esc(errText(e))); return; }
  const back = (r.zurueck || []).length, skipped = (r.uebersprungen || []).length;
  toast(esc(skipped ? t('ord.undoneSome', { n: back, all: back + skipped }) : t(back === 1 ? 'ord.undone' : 'ord.undoneN', { n: back })), null, 10000);
  document.querySelectorAll('figure.ord-block').forEach(fig => reloadOrdnung(fig));
}

function blockFailed(fig, key) {
  fig.classList.add('chart--failed');
  fig.classList.remove('geomap');
  fig.innerHTML = `<p class="chart__note">${esc(t(key))}</p><pre><code>${esc(fig.dataset.src)}</code></pre>`;
}

// Mermaid is big (2.7 MB), so it is loaded only when a page holds a diagram.
// securityLevel 'strict': labels are text, no clicks, no scripts – Mermaid cleans its own SVG.
let chartSeq = 0;

async function drawCharts(codes) {
  // swap each code block for an empty box first, keeping the text, so the page does not wait
  const boxes = codes.map(code => {
    const fig = document.createElement('div');
    fig.className = 'chart';
    fig.dataset.src = code.textContent;
    code.parentElement.replaceWith(fig);
    return fig;
  });
  try { await loadScript('vendor/mermaid/mermaid.min.js'); } catch { boxes.forEach(chartFailed); return; }
  for (const fig of boxes) await drawChart(fig);
}

async function drawChart(fig) {
  const theme = $('theme-dark').disabled ? 'default' : 'dark';
  if (mermaidTheme !== theme) {
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme, suppressErrorRendering: true });
    mermaidTheme = theme;
  }
  const id = 'chart-' + (++chartSeq);
  try {
    const { svg } = await mermaid.render(id, fig.dataset.src);
    fig.innerHTML = svg;
    fig.classList.remove('chart--failed', 'chart--full');
    // a big diagram is shrunk to the page width; a tap shows it at full size (scroll sideways)
    const pic = fig.querySelector('svg');
    const full = pic?.viewBox?.baseVal?.width || 0;
    if (pic && full > fig.clientWidth) {
      fig.classList.add('chart--zoom');
      fig.title = t('page.chartZoom');
      fig.onclick = () => {
        const on = fig.classList.toggle('chart--full');
        pic.style.maxWidth = on ? 'none' : `${full}px`;
        pic.style.width = on ? `${full}px` : '';
      };
    }
  } catch {
    document.getElementById(id)?.remove();
    document.getElementById('d' + id)?.remove();
    chartFailed(fig);
  }
}

const chartFailed = fig => blockFailed(fig, 'page.chartError');

// after switching light/dark the diagrams on screen are drawn again in the new colours
function redrawCharts() {
  document.querySelectorAll('.md .chart:not(.chart--failed)').forEach(drawChart);
}

async function showPage(box, doc) {
  box.innerHTML = '';
  const page = document.createElement('div');
  page.className = 'md md--preview';
  box.appendChild(page);
  try {
    const res = await fetch(`api/documents/${doc.id}/file`, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(res.statusText);
    if (State.selected !== doc) return;
    await renderPage(page, doc, await res.text());
  } catch (e) {
    page.innerHTML = `<p class="preview__none">${esc(errText(e))}</p>`;
  }
}

const Page = { doc: null, text: '', source: false };

async function openPageView(id, anchor = '') {
  const body = $('page-body');
  body.innerHTML = '';
  try {
    const doc = await api('documents/' + id);
    const res = await fetch(`api/documents/${doc.id}/file`, { credentials: 'same-origin' });
    Page.doc = doc;
    Page.text = await res.text();
    document.title = doc.title + ' – Wissen!';
    $('page-crumbs').innerHTML = [areaLabel(doc.area), ...(doc.folder ? doc.folder.split('/') : [])]
      .map(esc).join(' › ');
    $('page-download').href = `api/documents/${doc.id}/file?download=true`;
    paintPin($('page-pin'), doc);
    $('page-pin').onclick = () => togglePin(doc);
    $('page-edit').hidden = !canWrite(doc);
    $('page-menu').onclick = () => docMenu($('page-menu'), doc);
    $('page-ai').hidden = !aiFor(doc);
    $('page-ai').onclick = () => openAiTask(doc);
    $('page-meta').textContent = [doc.date ? formatDate(doc.date) : '', ...(doc.page_tags || []).map(x => '#' + x)]
      .filter(Boolean).join(' · ');
    await paintPageView();
    if (anchor) jumpTo($('page-body'), anchor);
    if (Edit.auto === doc.id) { Edit.auto = null; startEdit(); }
  } catch (e) {
    body.innerHTML = `<p class="preview__none">${esc(errText(e))}</p>`;
  }
}

function paintPageView() {
  const body = $('page-body');
  $('page-source').setAttribute('aria-pressed', Page.source);
  body.classList.toggle('page-body--source', Page.source);
  if (Page.source) body.innerHTML = `<pre class="md-source">${esc(Page.text)}</pre>`;
  else return renderPage(body, Page.doc, Page.text);
}

function initPage() {
  $('mcp-on').addEventListener('change', saveMcp);
  initAiTask();
  initEdit();
  initVersions();
  $('page-source').addEventListener('click', () => { Page.source = !Page.source; paintPageView(); });
  addEventListener('hashchange', () => { if (!/^#\/seite\//.test(location.hash)) document.title = 'Wissen!'; });
}
