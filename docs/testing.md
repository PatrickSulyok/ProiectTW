# Testarea inițială – DailyHub Demo

## Date de probă

- Task valid: titlu `Pregătire prezentare`, descriere `Slides pentru curs`, prioritate `high`, termen `2026-12-10`.
- Task invalid: titlu gol sau doar spații.
- Task invalid: prioritate `urgent` (în afara valorilor acceptate).
- ID inexistent: `99999999`.

## Teste automate

Comandă: `npm test`.

Testele din `test/validation.test.js` verifică titlul, prioritatea, data calendaristică, identificatorii și modificarea fără câmpuri. Ele rulează independent de PostgreSQL.

**Rezultatele testelor automate în mediul de pregătire (Node.js 22):** 6 teste executate, 6 trecute, 0 eșuate. Se recomandă repetarea testelor și pe calculatorul de prezentare.

## Scenarii manuale end-to-end

| Scenariu | Pași | Rezultat așteptat | Rezultat obținut |
|---|---|---|---|
| Listare | Deschideți pagina cu serverul și DB pornite | GET 200, listă de taskuri | De verificat local |
| Creare | Adăugați `Pregătire prezentare` | POST 201, task afișat | De verificat local |
| Persistență | Reîncărcați pagina | Taskul este păstrat | De verificat local |
| Editare | Modificați prioritatea | PATCH 200, noua valoare apare | De verificat local |
| Finalizare | Bifați taskul | PATCH 200, `completed=true` | De verificat local |
| Ștergere | Apăsați Șterge și confirmați | DELETE 204, taskul dispare | De verificat local |
| Validare | Salvați fără titlu | Formularul indică eroarea | De verificat local |
| ID inexistent | PATCH `/api/tasks/99999999` | 404 | De verificat local |
| DB oprită | Opriți PostgreSQL, reîncărcați | 503, mesaj de eroare | De verificat local |

## Limitări și posibile erori

- Nu există autentificare; toate taskurile sunt într-o singură listă demonstrativă.
- Nu există calendar, Workspace-uri sau invitații.
- Pentru persistență este necesar ca PostgreSQL să ruleze și variabilele din `.env` să corespundă instanței locale.
- Dacă portul 5432 sau 3000 este ocupat, configurația locală trebuie ajustată.
- Testele automate unitare nu substituie testarea operațiilor reale cu baza de date.

După rulare se pot înlocui valorile „De verificat local” cu rezultatele obținute și se pot adăuga capturi de ecran relevante.
