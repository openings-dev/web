# Datenmethodik

## Zweck und Umfang

Openings indexiert offene Stellen aus öffentlichen Issues ausgewählter GitHub-Communities. Die Zusammenfassung kann Position, Unternehmen, Arbeitsort, Arbeitsmodell und Technologien enthalten. Die ursprüngliche Beschreibung, Vergütung und persönliche Kontaktdaten bleiben außerhalb des Index.

## Geeignete Quellen

Eine Quelle muss ein öffentliches Repository sein, dessen Issues bewusst für Stellen genutzt werden. Jede Quelle wird vor der Aufnahme geprüft. Verwendet sie Job-Labels, werden nur konfigurierte Labels erfasst; ein reines Job-Board kann ohne Labels erfasst werden. Aufnahme bedeutet keine Empfehlung.

## Synchronisierungsrhythmus und Issue-Status

Die Quellen werden alle drei Stunden geprüft. Geschlossene, nicht mehr verfügbare und ausgesetzte Stellen werden nach der Prüfung aus dem öffentlichen Index entfernt. Bleibt ein Issue länger als 90 Tage unverändert, wird die Stelle ausgeblendet. GitHub-Ausfälle und Zugriffslimits können die Aktualisierung verzögern. `/status` zeigt die letzte erfolgreiche Synchronisierung, die Anzahl der Stellen, aktuelle Aktivitäten und den Verlauf der letzten 30 Tage.

## Geografie

Quellen- und Jobgeografie sind getrennt. Das Land der Community belegt nicht den Arbeitsort. Land, Stadt, Region, Arbeitsmodell und Remote-Einschränkungen stammen aus expliziten Feldern oder vorsichtigen Ableitungen. Ohne ausreichende Belege bleibt der Wert unbekannt. „Remote“ bedeutet nicht automatisch weltweit.

## Taxonomie

Tags stammen aus einem festgelegten Vokabular für Fachgebiete, Technologien, Erfahrung, Beschäftigungsarten, Arbeitsmodelle und Sprachen. Freie Labels und Moderationsvermerke bleiben außerhalb des Index.

## Gruppierung von Duplikaten

Ausschreibungen werden nur bei starken gemeinsamen Belegen gruppiert, etwa derselben konkreten Bewerbungs-URL oder stabilen normalisierten Signalen. Allgemeine Firmenwebseiten, Karriereindizes, Artikel und Dokumentation reichen nicht. Eine kanonische Stelle zeigt alle Quellenlinks. Heuristiken können Grenzfälle weiter übersehen oder falsch gruppieren.

## Aktualität

Das Alter wird aus der ursprünglichen Veröffentlichung beim Snapshot berechnet. Bis 30 Tage gilt `fresh`, 31 bis 90 `aging`, danach `stale`. Filter für 7, 30 und 90 Tage nutzen denselben Zeitpunkt. Ein neues Datum garantiert keine offene Bewerbung.

## Feldherkunft

Bei Arbeitsort, Erfahrung und Arbeitsmodell steht `declared` für eine ausdrückliche Angabe in der Quelle, `inferred` für eine abgeleitete Angabe und `unknown` für unzureichende Informationen.

## Bewerbungslinks

Openings kann vor der Veröffentlichung das Ziel eines Bewerbungslinks prüfen und Kurzlinks folgen. Ein unklares Ergebnis kann die Anzeige vorübergehend ausblenden. Auch wenn der Link funktioniert, kann die Bewerbungsfrist bereits abgelaufen sein.

## Korrekturen und Support

Für eine [Korrektur oder Entfernung](https://openings.dev/copyright/) sende die URL oder Stellen-ID an [support@openings.dev](mailto:support@openings.dev). Lass persönliche Daten und den ursprünglichen Anzeigentext in öffentlichen Issues weg.

## Datenschutz und Beobachtbarkeit

Sentry erhält bereinigte technische Fehler ohne standardmäßige Personendaten, Replay, rohe Header oder rohe Pipeline-Meldungen. Mixpanel lädt nur nach ausdrücklicher Einwilligung und erhält wenige erlaubte Ereignisse. Wir sammeln keine automatische Erfassung, Aufzeichnungen, rohe Suchtexte, E-Mails, vollständigen URLs oder Werbeprofile. Einstellungen und gespeicherte Stellen bleiben lokal.

## Grenzen und Autorität

Maßgeblich für Details und Bewerbungen ist das ursprüngliche GitHub-Issue. Der Index kann Fehler enthalten oder veraltet sein. Openings überprüft Arbeitgeber nicht und garantiert keinen Bewerbungserfolg.
