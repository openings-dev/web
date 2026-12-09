# Datenschutzerklärung

_Datum des Inkrafttretens: 9. Dezember 2026_

Openings erleichtert das Auffinden öffentlicher Tech-Stellenanzeigen. Diese Erklärung gilt für die Openings-Website und die mobile App und erläutert, welche Informationen sie anzeigen, was sie auf deinem Gerät speichern und wann sie Verbindungen zu externen Diensten herstellen.

## 1. Von Openings angezeigte öffentliche Daten

Openings liest öffentliche Daten aus dem Repository `openings-dev/data-pipeline`. Eine Stellenanzeige kann Titel, Beschreibung, Auszug, Tags, Arbeitsort, Vergütungsangaben, Daten, Quell-URL, Repository und Community-Identität enthalten.

Openings zeigt außerdem öffentliche GitHub-Kontoinformationen an, die einer Stellenanzeige zugeordnet sind, darunter Name, Benutzername und Avatar-URL der Autorin oder des Autors. Den Link zum GitHub-Profil leitet Openings aus dem öffentlichen Benutzernamen ab. Autorprofilseiten werden aus diesen öffentlichen Stellenanzeigendaten erstellt. Sie bedeuten nicht, dass Openings die angezeigte Person, Organisation oder den Arbeitgeber überprüft hat, vertritt oder mit ihnen verbunden ist.

## 2. Auf deinem Gerät gespeicherte Einstellungen

Openings speichert Sprache, Design, gespeicherte und angesehene Stellen, Sucheinstellungen sowie deine Analyse- und Benachrichtigungsentscheidungen im lokalen Speicher des Browsers oder Mobilgeräts. Diese Daten stellen die gewählte Nutzung wieder her und erstellen kein Konto. Sie bleiben dort, bis du sie änderst, die Website- oder App-Daten löschst oder die App deinstallierst.

In der mobilen App werden die Benutzernamen blockierter Autoren nur auf deinem Gerät gespeichert, um ihre Stellenanzeigen auszublenden, einschließlich gespeicherter Stellen. Du kannst Autoren im Navigationsmenü wieder freigeben, ohne gespeicherte Stellen zu löschen. Die Benutzernamen blockierter Autoren werden nicht als Analysedaten gesendet.

## 3. Technische Überwachung und optionale Analyse

Wenn konfiguriert, erhält Sentry bereinigte technische Fehler zur Diagnose. Die Android- und iOS-Apps nutzen außerdem Firebase Crashlytics für automatische Berichte über native Abstürze. Openings deaktiviert die standardmäßige Erfassung personenbezogener Daten und Sitzungsaufzeichnungen und sendet nicht absichtlich Suchanfragen, Stelleninhalte, Anfragekörper, Cookies, Nutzeridentitäten oder URL-Parameter. Diagnosedienste können technische Informationen über App, Gerät, Betriebssystem, Version und Absturz erhalten, die zur Fehlererkennung erforderlich sind.

Unter iOS ist ab Version 0.1.1 Build 3 die Datenerfassung durch Mixpanel und Firebase Analytics deaktiviert. Es gibt weder eine Analyse-Einwilligung noch einen Analyseschalter; eine frühere Auswahl kann die Erfassung nicht aktivieren. Benachrichtigungen, Remote Config und Absturzdiagnosen bleiben davon getrennt. Die nachfolgend beschriebenen Mixpanel-Einstellungen gelten für die Website und die Android-App.

Die Produktanalyse mit Mixpanel bleibt deaktiviert, bis du ausdrücklich zustimmst. Danach erhält es nur eine kleine Liste anonymer Produkt-Ereignisse, etwa Filterdimension, Ergebnisspanne, Stellen-ID oder Klick zur Originalquelle. Suchtexte, Stelleninhalte, E-Mail-Adressen, vollständige URLs, IP-basierte Standorte, automatische Seitenaufrufe, Autocapture und Sitzungsaufzeichnungen werden nicht erfasst.

Diese Seite steuert die Website-Analyse in diesem Browser. In der Android-App kannst du die Analyse unter „Optionale Produktanalyse“ im Navigationsmenü erlauben oder deaktivieren. Diese Entscheidungen sind unabhängig voneinander. Die Deaktivierung stoppt die Übermittlung von Produkt-Ereignissen und setzt die lokale Analyseidentität zurück, ohne gespeicherte Stellen oder andere Einstellungen zu entfernen. Bereits beim Analysedienst eingegangene Ereignisse werden dadurch nicht gelöscht.

In der mobilen App wird OneSignal mit erforderlicher Einwilligung initialisiert. Openings aktiviert die Benachrichtigungsverarbeitung erst, nachdem du Benachrichtigungen in der App erlaubt hast. Für die Anzeige ist zusätzlich die Betriebssystemberechtigung erforderlich; dies sind getrennte Einstellungen. OneSignal kann dann eine Geräte- oder Installationskennung sowie die für Versand und Funktion der Benachrichtigungen erforderlichen Zustell- oder Interaktionsdaten verarbeiten. Du kannst Benachrichtigungen in den Geräteeinstellungen deaktivieren.

Die Android- und iOS-Apps verwenden Firebase Remote Config für Kompatibilitäts- und Update-Einstellungen. Firebase verarbeitet dafür technische Installations- und Verbindungsdaten.

Fragen zur Überwachung oder Analyse kannst du an support@openings.dev senden.

## 4. Externe Anfragen und Links

Die Website bezieht ihren öffentlichen Stellenindex aus auf GitHub gehosteten Rohdateien. Wenn ein Avatar verfügbar ist, ruft dein Browser die in den öffentlichen Daten enthaltene URL des externen Bildes ab; dieses Bild kann auf GitHub oder einer anderen Domain gehostet sein. Wenn du eine Stellenanzeige, ein Repository, ein Profil, eine Diskussion oder einen anderen externen Link öffnest, gelangst du zum Zieldienst, der die Anfrage nach seinen eigenen Bedingungen und seiner eigenen Datenschutzerklärung verarbeitet.

## 5. Verwendung der Daten

Openings verwendet die oben genannten öffentlichen Einträge, um Suche, Filter, Community-Seiten, Autorprofilseiten, Stellendetails und Links zurück zu jeder Originalquelle bereitzustellen. Openings nimmt keine Bewerbungen entgegen, erstellt keine Bewerberkonten und überprüft weder Arbeitgeber noch Stellenanzeigen.

## 6. Fragen, Korrekturen und Entfernungsanfragen

Wenn öffentliche Informationen unzutreffend sind oder aus dem Index entfernt werden sollen, nutze das [Formular für Inhaltskorrektur oder -entfernung](https://github.com/openings-dev/web/issues/new?template=content_correction.yml) oder schreibe an support@openings.dev. Gib die betroffene Openings-URL und die URL der Originalquelle an, damit Mitwirkende die Anfrage prüfen können.

Informationen, die du per E-Mail oder über GitHub sendest, werden über den jeweiligen Kanal verarbeitet, damit Mitwirkende auf deine Anfrage antworten können. Teile keine sensiblen personenbezogenen Informationen mit, die für die Anfrage nicht erforderlich sind.

## 7. Datenänderungen und Aufbewahrung

Informationen zu Stellen und Autorinnen bzw. Autoren ändern sich, wenn sich ihre öffentliche Quelle und die veröffentlichten Openings-Daten ändern. Design- und Spracheinstellungen bleiben in deinem Browser, bis du sie änderst oder den lokalen Speicher löschst.

## 8. Sicherheit

Melde Sicherheitslücken vertraulich an security@openings.dev statt in einem öffentlichen Issue. Die Reaktionszeiten können variieren, weil das Projekt von Mitwirkenden gepflegt wird.

## 9. Aktualisierungen dieser Erklärung

Diese Erklärung kann sich ändern, wenn sich das Produkt oder seine Datenverarbeitung ändert. Das Datum des Inkrafttretens am Seitenanfang kennzeichnet die aktuell veröffentlichte Version.
