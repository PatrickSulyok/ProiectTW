# Testarea inițială – DailyHub Demo

## Date de probă

- Task valid: titlu `Pregătire prezentare`, descriere `Slides pentru curs`, prioritate `high`, termen `2026-12-10`.
- Task invalid: titlu gol sau doar spații.
- Task invalid: prioritate `urgent` (în afara valorilor acceptate).
- ID inexistent: `99999999`.

## Teste automate

Mediu de testare: Node.js v26.13.0

Comanda: npm test

Teste executate: 6
Teste trecute: 6
Teste eșuate: 0
Teste omise: 0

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
