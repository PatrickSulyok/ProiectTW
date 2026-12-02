# DailyHub – Prototip funcțional

Prototip pentru **Tehnologii Web**, limitat la modulul de **gestionare a taskurilor personale**. Utilizatorul poate crea, consulta, edita, finaliza/redeschide și șterge taskuri. Modificările sunt stocate în PostgreSQL și persistă după reîncărcarea paginii.

## Tehnologii

- **Frontend:** HTML5, CSS3, JavaScript
- **Backend:** Node.js, Express.js (API REST)
- **Persistență:** PostgreSQL (biblioteca `pg`)

## Instalare și rulare în VS Code

**Necesare:** Node.js 20+ și PostgreSQL 16+ (sau Docker Desktop pentru pornirea PostgreSQL).

1. Deschideți folderul `DailyHub-Demo` în VS Code și apoi **Terminal → New Terminal**.
2. În terminal, rulați:

   ```bash
   npm install
   ```

3. Copiați configurația:

   ```bash
   cp .env.example .env
   ```

4. Porniți baza de date folosind **una** dintre metodele de mai jos:

   - **Docker Desktop instalat și pornit** (varianta recomandată):

     ```bash
     docker compose up -d
     ```

   - **PostgreSQL instalat local:** creați utilizatorul `dailyhub` cu parola `dailyhub_local` și baza de date `dailyhub_db`, apoi asigurați-vă că serviciul rulează pe portul 5432. Dacă folosiți alt cont sau alt port, modificați `.env`.

5. Inițializați schema și porniți serverul:

   ```bash
   npm run db:init
   npm start
   ```

6. Deschideți **http://localhost:3000**. Pentru oprire, `Control + C` în terminal.

La prima pornire, lista taskurilor este goală. Adăugați un task din butonul **Task nou**. `db:init` poate fi rulat din nou fără să șteargă taskurile existente.

**Important:** doar deschiderea proiectului în VS Code nu pornește automat serverul sau baza de date. Nu încărcați pe GitHub fișierul `.env` și folderul `node_modules` (sunt excluse în `.gitignore`). Configurația din `.env.example` este destinată exclusiv dezvoltării locale.

## Funcționalități implementate

- Afișarea listei și a numărului de taskuri în lucru/finalizate.
- Crearea taskurilor (titlu obligatoriu, descriere, prioritate, termen-limită opțional).
- Editarea taskurilor existente.
- Marcarea taskurilor ca finalizate sau nefinalizate.
- Ștergerea taskurilor, după confirmare.
- Validarea datelor pe server și afișarea erorilor în interfață.
- Persistența reală a datelor în PostgreSQL.

Nu sunt implementate autentificarea, workspace-urile, invitațiile sau calendarul; acestea rămân planificate în documentele inițiale ale proiectului.

## Flux demonstrabil end-to-end

1. Accesați `http://localhost:3000`.
2. Apăsați **Task nou**, introduceți titlul „Pregătire prezentare” și salvați.
3. Frontend-ul trimite `POST /api/tasks`; Express validează și inserează în tabelul PostgreSQL `tasks`.
4. Frontend-ul solicită `GET /api/tasks` și afișează noul task.
5. Modificați prioritatea sau bifați finalizarea: frontend-ul trimite `PATCH /api/tasks/:id`.
6. Reîncărcați pagina: datele rămân salvate în baza de date.
7. Pentru ștergere, apăsați **Șterge**; serverul execută `DELETE /api/tasks/:id`.

## API REST

| Metodă | Rută | Acțiune |
|---|---|---|
| `GET` | `/api/tasks` | Listarea taskurilor, HTTP 200 |
| `POST` | `/api/tasks` | Crearea unui task, HTTP 201 |
| `PATCH` | `/api/tasks/:id` | Modificarea unui task, HTTP 200 |
| `DELETE` | `/api/tasks/:id` | Ștergerea unui task, HTTP 204 |

Erori tratate: date invalide (400), task inexistent (404), JSON invalid (400), cerere prea mare (413), indisponibilitatea bazei de date (503).

## Testare

Rulați testele de validare cu:

```bash
npm test
```

Pentru verificarea funcțională completă, trebuie să fie pornite și PostgreSQL și serverul Express. Scenariile, datele de probă și limitările sunt descrise în [docs/testing.md](docs/testing.md).

## Documentație

- [Arhitectura implementată](docs/architecture.md)
- [Modelul de date și persistența](docs/data-model.md)
- [Scenarii și rezultate de testare](docs/testing.md)

Proiectul este un prototip redus al aplicației DailyHub documentate inițial în repository-ul `ProiectTW`.
