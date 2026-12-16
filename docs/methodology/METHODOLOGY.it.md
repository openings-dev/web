# Metodologia dei dati

## Scopo e ambito

Openings indicizza le offerte aperte condivise nelle issue pubbliche delle comunità GitHub selezionate. Il riepilogo può includere ruolo, azienda, località, modalità di lavoro e tecnologie. L’indice esclude la descrizione originale, la retribuzione e i recapiti personali.

## Fonti idonee

La fonte deve essere un repository pubblico le cui issue siano usate intenzionalmente per pubblicare lavoro. Ogni fonte viene esaminata prima del catalogo. Se usa label per le offerte, raccogliamo solo quelle configurate; una bacheca dedicata può essere raccolta senza label. L’inclusione non è un’approvazione.

## Frequenza di sincronizzazione e stato della issue

La procedura consulta le fonti ogni tre ore. Le offerte chiuse, non disponibili o sospese escono dall’indice pubblico dopo la verifica. Le offerte con issue non aggiornate da più di 90 giorni vengono nascoste. Problemi o limiti di GitHub possono ritardare gli aggiornamenti. `/status` mostra l’ultima sincronizzazione riuscita, i totali, l’attività recente e la cronologia degli ultimi 30 giorni.

## Geografia

Geografia della fonte e del lavoro sono separate. Il paese della comunità non dimostra il luogo dell’offerta. Paese, città, suddivisione, modalità e vincoli da remoto derivano da campi espliciti o inferenze prudenti. Senza prove restano sconosciuti. “Da remoto” non significa automaticamente mondiale.

## Tassonomia

I tag derivano da un vocabolario controllato per aree, tecnologie, esperienza, contratti, modalità di lavoro e lingue. L’indice esclude le etichette libere e le note di moderazione.

## Raggruppamento dei duplicati

Le pubblicazioni vengono raggruppate solo con prove forti, come lo stesso URL specifico di candidatura o segnali normalizzati stabili. Homepage, indici carriere, articoli e documentazione generici non bastano. Mostriamo un’offerta canonica con tutte le fonti. Le euristiche possono ancora perdere o unire male casi limite.

## Attualità

L’età parte dalla pubblicazione originale al momento dello snapshot. Fino a 30 giorni è `fresh`, da 31 a 90 `aging`, oltre `stale`. I filtri 7, 30 e 90 giorni usano lo stesso orario. Una data recente non garantisce che l’offerta sia aperta.

## Provenienza dei campi

Per località, esperienza e modalità di lavoro, `declared` indica un dato esplicito nella fonte, `inferred` una deduzione e `unknown` informazioni insufficienti.

## Link di candidatura

Openings può verificare la destinazione dei link di candidatura e seguire i link abbreviati prima della pubblicazione. Un risultato incerto può sospendere l’offerta. Un link funzionante non garantisce che l’azienda accetti ancora candidature.

## Correzioni e supporto

Per richiedere una [correzione o rimozione](https://openings.dev/copyright/), invia l’URL o l’ID dell’offerta a [support@openings.dev](mailto:support@openings.dev). Evita di condividere dati personali o la descrizione originale nelle issue pubbliche.

## Privacy e osservabilità

Sentry riceve errori tecnici sanificati, senza dati personali predefiniti, replay, header grezzi o messaggi grezzi della pipeline. Mixpanel si carica solo con consenso esplicito e riceve pochi eventi consentiti. Non raccogliamo autocapture, registrazioni, ricerca grezza, email, URL completi o profili pubblicitari. Preferenze e offerte salvate restano nello storage locale.

## Limiti e autorità

Verifica i dettagli e le istruzioni per candidarti nella issue originale di GitHub. L’indice può contenere errori o dati non aggiornati. Openings non verifica i datori di lavoro e non garantisce l’esito delle candidature.
