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
| Listare | Deschiderea aplicației | Taskurile sunt afișate | Reușit |
| Creare | Adăugarea unui task nou | Taskul apare în listă | Reușit |
| Persistență | Reîncărcarea paginii | Taskul rămâne salvat | Reușit |
| Editare | Modificarea titlului și priorității | Modificările sunt salvate | Reușit |
| Finalizare | Bifarea unui task | Taskul apare ca finalizat | Reușit |
| Ștergere | Ștergerea unui task | Taskul dispare definitiv | Reușit |
| Validare | Salvarea unui task fără titlu | Salvarea este împiedicată | Reușit |
| ID inexistent | PATCH /api/tasks/99999999 | HTTP 404 | Neverificat |
| DB oprită | Oprirea PostgreSQL | Mesaj de eroare | Neverificat |

## Limitări și posibile erori

- Nu există autentificare; toate taskurile sunt într-o singură listă demonstrativă.
- Nu există calendar, Workspace-uri sau invitații.
- Pentru persistență este necesar ca PostgreSQL să ruleze și variabilele din `.env` să corespundă instanței locale.
- Dacă portul 5432 sau 3000 este ocupat, configurația locală trebuie ajustată.
- Testele automate unitare nu substituie testarea operațiilor reale cu baza de date.

După rulare se pot înlocui valorile „De verificat local” cu rezultatele obținute și se pot adăuga capturi de ecran relevante.
